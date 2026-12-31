#!/usr/bin/env python3
"""
雅思神仙 · 本地静态服务器 + Anthropic/OpenAI 兼容代理

用法:
    python3 server.py                 # http://127.0.0.1:4173
    python3 server.py --no-open
    python3 server.py --host 0.0.0.0  # 同 Wi-Fi 的手机可访问（iOS 麦克风需 HTTPS）

Key 来源（优先级从高到低）:
  1. 请求头 X-User-API-Key（App 设置里填的本机 Key，仅此浏览器）
  2. 环境变量 / 同目录 .env 里的 AI_API_KEY

CCSub:
  AI_BASE_URL=https://www.ccsub.net
  AI_FORMAT=anthropic                  # 默认；OpenAI 兼容则填 openai
  AI_MODEL=claude-sonnet-5-5
"""
from __future__ import annotations

import argparse
import json
import mimetypes
import os
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_PORT = 4173
MAX_BODY = 512 * 1024
ALLOWED_AI_MAX_TOKENS = 4000
BLOCKED_PREFIXES = (".git", "scripts", "desktop", "tests", "data")
BLOCKED_FILES = {"server.py", "start.command", ".env", ".env.example", ".gitignore"}


def load_dotenv() -> None:
    path = BASE_DIR / ".env"
    if not path.exists():
        return
    try:
        for raw in path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            key = key.strip()
            value = value.strip().strip('"').strip("'")
            if key and key not in os.environ:
                os.environ[key] = value
    except Exception as exc:  # pragma: no cover
        print(f"读取 .env 失败：{exc}", file=sys.stderr)


def ai_env() -> dict:
    key = (
        os.environ.get("AI_API_KEY")
        or os.environ.get("ANTHROPIC_AUTH_TOKEN")
        or os.environ.get("ANTHROPIC_API_KEY")
        or ""
    ).strip()
    base = (
        os.environ.get("AI_BASE_URL")
        or os.environ.get("ANTHROPIC_BASE_URL")
        or "https://www.ccsub.net"
    ).strip().rstrip("/")
    return {
        "key": key,
        "base": base,
        "model": (os.environ.get("AI_MODEL") or "claude-sonnet-5-5").strip(),
        "format": (os.environ.get("AI_FORMAT") or "anthropic").strip().lower(),
    }


def anthropic_url(base: str) -> str:
    base = base.rstrip("/")
    if base.endswith("/v1/messages"):
        return base
    if base.endswith("/v1"):
        return base + "/messages"
    return base + "/v1/messages"


def openai_url(base: str) -> str:
    base = base.rstrip("/")
    if base.endswith("/chat/completions"):
        return base
    if base.endswith("/v1"):
        return base + "/chat/completions"
    return base + "/v1/chat/completions"


def extract_upstream_error(raw: bytes, status: int) -> tuple[str, str]:
    text = raw.decode("utf-8", "replace")[:4000]
    try:
        data = json.loads(text)
        error = data.get("error")
        if isinstance(error, dict):
            return str(error.get("message") or error.get("type") or f"上游返回 {status}"), str(error.get("type") or "")
        if isinstance(error, str):
            return error, ""
        return str(data.get("message") or f"上游返回 {status}"), ""
    except Exception:
        return text[:400] or f"上游返回 {status}", ""


def clean_messages(messages) -> list[dict]:
    if not isinstance(messages, list):
        raise ValueError("messages must be a list")
    out = []
    for item in messages[:40]:
        if not isinstance(item, dict):
            continue
        role = item.get("role")
        content = item.get("content")
        if role not in ("user", "assistant"):
            continue
        if not isinstance(content, str):
            continue
        if len(content) > 60000:
            content = content[:60000]
        out.append({"role": role, "content": content})
    if not out:
        raise ValueError("messages is empty")
    return out


class Handler(BaseHTTPRequestHandler):
    server_version = "ButterflyIELTS/1.0"

    def log_message(self, fmt, *args):
        if self.path.startswith("/api/"):
            print(f"[api] {self.command} {self.path} {args[1] if len(args) > 1 else ''}")
        elif self.command != "GET":
            print(f"[{self.command}] {self.path}")

    # -------- helpers --------
    def send_bytes(self, status: int, body: bytes, content_type: str):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "same-origin")
        super().end_headers()
        if self.command != "HEAD":
            try:
                self.wfile.write(body)
            except (BrokenPipeError, ConnectionResetError):
                pass

    def send_json(self, status: int, payload: dict):
        self.send_bytes(status, json.dumps(payload, ensure_ascii=False).encode("utf-8"), "application/json; charset=utf-8")

    def send_text(self, status: int, text: str):
        self.send_bytes(status, text.encode("utf-8"), "text/plain; charset=utf-8")

    def read_json(self) -> dict:
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            raise ValueError("Content-Length 不对")
        if length <= 0 or length > MAX_BODY:
            raise ValueError("请求体为空或太大")
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except Exception:
            raise ValueError("请求体不是 JSON")
        if not isinstance(data, dict):
            raise ValueError("请求体应为对象")
        return data

    def api_status(self):
        cfg = ai_env()
        base_host = ""
        try:
            base_host = urllib.parse.urlparse(cfg["base"]).hostname or ""
        except Exception:
            pass
        self.send_json(200, {
            "ok": True,
            "hasKey": bool(cfg["key"]),
            "model": cfg["model"],
            "format": cfg["format"],
            "baseHost": base_host,
            "proxy": "local"
        })

    def api_ai(self):
        try:
            data = self.read_json()
            messages = clean_messages(data.get("messages"))
        except ValueError as exc:
            self.send_json(400, {"ok": False, "error": str(exc), "code": "BAD_REQUEST"})
            return

        cfg = ai_env()
        key = (self.headers.get("X-User-API-Key") or "").strip() or cfg["key"]
        if not key:
            self.send_json(503, {"ok": False, "error": "还没有配置 AI Key。请在本机 .env 或 App 设置里填 CCSub Key。", "code": "NO_KEY"})
            return
        if not cfg["base"]:
            self.send_json(503, {"ok": False, "error": "还没有配置 AI_BASE_URL。", "code": "NO_BASE"})
            return

        fmt = str(data.get("format") or cfg["format"] or "anthropic").lower()
        if fmt not in ("anthropic", "openai"):
            fmt = "anthropic"
        model = str(data.get("model") or cfg["model"] or "claude-sonnet-5-5").strip() or "claude-sonnet-5-5"
        system = data.get("system") if isinstance(data.get("system"), str) else ""
        try:
            max_tokens = int(data.get("maxTokens") or data.get("max_tokens") or 900)
        except Exception:
            max_tokens = 900
        max_tokens = max(16, min(ALLOWED_AI_MAX_TOKENS, max_tokens))

        if fmt == "anthropic":
            url = anthropic_url(cfg["base"])
            payload = {"model": model, "max_tokens": max_tokens, "messages": messages}
            if system.strip():
                payload["system"] = system
            headers = {
                "Content-Type": "application/json",
                "x-api-key": key,
                "anthropic-version": "2023-06-01",
                "Accept": "application/json",
                "User-Agent": "ielts-butterfly/1.0"
            }
        else:
            url = openai_url(cfg["base"])
            chat_messages = ([{"role": "system", "content": system}] if system.strip() else []) + messages
            payload = {"model": model, "messages": chat_messages, "max_tokens": max_tokens}
            headers = {
                "Content-Type": "application/json",
                "Authorization": f"Bearer {key}",
                "Accept": "application/json",
                "User-Agent": "ielts-butterfly/1.0"
            }

        request = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"), headers=headers, method="POST")
        try:
            with urllib.request.urlopen(request, timeout=120) as response:
                raw = response.read()
                status = response.status
        except urllib.error.HTTPError as exc:
            message, err_type = extract_upstream_error(exc.read(), exc.code)
            lower = (message + " " + err_type).lower()
            code = "UPSTREAM"
            if exc.code == 429 or "rate" in lower:
                code = "RATE_LIMIT"
            elif exc.code in (401, 403) or "auth" in lower or "api key" in lower:
                code = "AUTH"
            elif "quota" in lower or "balance" in lower or "credit" in lower:
                code = "QUOTA"
            public_status = 429 if exc.code == 429 else 502
            self.send_json(public_status, {"ok": False, "error": message[:500], "code": code, "status": exc.code})
            return
        except urllib.error.URLError as exc:
            self.send_json(502, {"ok": False, "error": f"连不上 AI 上游：{exc.reason}", "code": "UPSTREAM"})
            return
        except Exception as exc:
            self.send_json(502, {"ok": False, "error": f"AI 请求失败：{exc}", "code": "UPSTREAM"})
            return

        try:
            parsed = json.loads(raw.decode("utf-8"))
        except Exception:
            self.send_json(502, {"ok": False, "error": "AI 上游返回了无法解析的内容。", "code": "BAD_UPSTREAM"})
            return

        text = ""
        if fmt == "anthropic":
            content = parsed.get("content")
            if isinstance(content, list):
                parts = []
                for block in content:
                    if isinstance(block, dict) and block.get("type") == "text":
                        parts.append(str(block.get("text") or ""))
                text = "".join(parts)
            if not text and isinstance(parsed.get("completion"), str):
                text = parsed["completion"]
            usage = parsed.get("usage") or {}
        else:
            choices = parsed.get("choices") or []
            message = (choices[0] or {}).get("message") if choices else {}
            content = message.get("content") if isinstance(message, dict) else ""
            if isinstance(content, list):
                text = "".join(str(part.get("text") or "") for part in content if isinstance(part, dict))
            else:
                text = str(content or "")
            usage = parsed.get("usage") or {}

        if not text.strip():
            self.send_json(502, {"ok": False, "error": "AI 上游没有返回文字。", "code": "EMPTY_UPSTREAM"})
            return
        self.send_json(200, {
            "ok": True,
            "text": text.strip(),
            "model": parsed.get("model") or model,
            "usage": usage,
            "format": fmt
        })

    def api_realtime_sdp(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            self.send_json(400, {"ok": False, "error": "Content-Length 不对", "code": "BAD_REQUEST"})
            return
        if length <= 0 or length > MAX_BODY:
            self.send_json(400, {"ok": False, "error": "没有收到 SDP 或太大", "code": "BAD_REQUEST"})
            return
        offer = self.rfile.read(length).decode("utf-8", errors="replace")
        key = (self.headers.get("X-User-Realtime-Key") or os.environ.get("DASHSCOPE_API_KEY") or "").strip()
        workspace = (self.headers.get("X-User-Realtime-Workspace") or os.environ.get("DASHSCOPE_WORKSPACE_ID") or "").strip()
        region = (self.headers.get("X-User-Realtime-Region") or os.environ.get("QWEN_REALTIME_REGION") or "cn-beijing").strip()
        model = (self.headers.get("X-User-Realtime-Model") or os.environ.get("QWEN_REALTIME_MODEL") or "qwen3.8-omni-flash-realtime").strip()
        if not key or not workspace:
            self.send_json(503, {"ok": False, "error": "还没有配置实时语音：需要通义 API Key 和工作空间 ID。", "code": "NO_KEY"})
            return
        if not re.fullmatch(r"[A-Za-z0-9_-]{1,64}", workspace):
            self.send_json(400, {"ok": False, "error": "工作空间 ID 格式不对。", "code": "BAD_WORKSPACE"})
            return
        if region not in ("cn-beijing", "ap-southeast-1"):
            self.send_json(400, {"ok": False, "error": "实时语音地域只能是 cn-beijing 或 ap-southeast-1。", "code": "BAD_REGION"})
            return
        if not re.fullmatch(r"[A-Za-z0-9._-]{1,80}", model):
            self.send_json(400, {"ok": False, "error": "实时语音模型名格式不对。", "code": "BAD_MODEL"})
            return
        target = f"https://{workspace}.{region}.maas.aliyuncs.com/api/v1/webrtc/realtime?model={urllib.parse.quote(model)}"
        request = urllib.request.Request(
            target,
            data=offer.encode("utf-8"),
            headers={
                "Content-Type": "application/sdp",
                "Accept": "application/sdp",
                "Authorization": f"Bearer {key}",
                "User-Agent": "ielts-butterfly/1.0",
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                answer = response.read()
        except urllib.error.HTTPError as exc:
            message, err_type = extract_upstream_error(exc.read(), exc.code)
            self.send_json(502, {"ok": False, "error": f"{message} {err_type}".strip()[:500], "code": "UPSTREAM", "status": exc.code})
            return
        except Exception as exc:
            self.send_json(502, {"ok": False, "error": f"连不上通义实时语音：{exc}", "code": "UPSTREAM"})
            return
        if not answer.lstrip().startswith(b"v=0"):
            self.send_json(502, {"ok": False, "error": "实时语音上游没有返回正确的 SDP。", "code": "BAD_SDP"})
            return
        self.send_bytes(200, answer, "application/sdp")

    # -------- routing --------
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/status":
            self.api_status()
            return
        if parsed.path == "/api/health":
            self.send_json(200, {"ok": True, "service": "ielts-butterfly"})
            return
        self.serve_static(parsed.path)

    def do_HEAD(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.send_response(404)
            self.end_headers()
            return
        self.serve_static(parsed.path, head=True)

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/ai":
            self.api_ai()
            return
        if parsed.path == "/api/realtime/sdp":
            self.api_realtime_sdp()
            return
        self.send_json(404, {"ok": False, "error": "Not found", "code": "NOT_FOUND"})

    def serve_static(self, raw_path: str, head: bool = False):
        path = urllib.parse.unquote(raw_path)
        if "\x00" in path:
            self.send_text(400, "Bad request")
            return
        rel = path.lstrip("/")
        if not rel:
            rel = "index.html"
        if rel.endswith("/"):
            rel += "index.html"
        parts = Path(rel).parts
        if any(part.startswith(".") for part in parts) or any(part in ("..",) for part in parts):
            self.send_text(403, "Forbidden")
            return
        if parts and (parts[0] in BLOCKED_PREFIXES or rel in BLOCKED_FILES):
            self.send_text(403, "Forbidden")
            return
        target = (BASE_DIR / rel).resolve()
        try:
            target.relative_to(BASE_DIR)
        except ValueError:
            self.send_text(403, "Forbidden")
            return
        if not target.exists():
            # SPA fallback only for extension-less paths.
            if "." not in target.name and path not in ("/api",):
                target = BASE_DIR / "index.html"
            else:
                self.send_text(404, "Not found")
                return
        if target.is_dir():
            target = target / "index.html"
            if not target.exists():
                self.send_text(404, "Not found")
                return
        try:
            body = target.read_bytes()
        except OSError:
            self.send_text(404, "Not found")
            return
        mime, encoding = mimetypes.guess_type(str(target))
        if target.suffix == ".webmanifest":
            mime = "application/manifest+json"
        elif target.suffix == ".m4a":
            mime = "audio/mp4"
        elif target.suffix == ".js":
            mime = "text/javascript"
        elif target.suffix == ".svg":
            mime = "image/svg+xml"
        elif target.suffix == ".json":
            mime = "application/json"
        if not mime:
            mime = "application/octet-stream"
        if encoding:
            mime += f"; charset={encoding}"
        elif mime.startswith("text/") or mime in ("application/json", "application/manifest+json", "text/javascript"):
            mime += "; charset=utf-8"
        if target.name in ("index.html", "sw.js") or target.suffix in (".html", ".js", ".css", ".webmanifest"):
            cache = "no-store, max-age=0"
        else:
            cache = "no-cache"
        self.send_response(200)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", cache)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "same-origin")
        super().end_headers()
        if not head:
            try:
                self.wfile.write(body)
            except (BrokenPipeError, ConnectionResetError):
                pass


def main() -> int:
    load_dotenv()
    parser = argparse.ArgumentParser(description="雅思神仙 本地服务器")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--no-open", action="store_true")
    args = parser.parse_args()
    cfg = ai_env()
    server = ThreadingHTTPServer((args.host, args.port), Handler)
    url = f"http://{'127.0.0.1' if args.host in ('0.0.0.0', '::') else args.host}:{args.port}/"
    print(f"\n🦋 雅思神仙 已启动：{url}")
    print(f"   AI: {'已配置 Key' if cfg['key'] else '未配置 Key（仍可使用本地模式）'} · 模型 {cfg['model']} · 格式 {cfg['format']} · 上游 {cfg['base']}")
    print("   按 Ctrl+C 结束\n")
    if not args.no_open:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n先休息一下，明天继续。")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
