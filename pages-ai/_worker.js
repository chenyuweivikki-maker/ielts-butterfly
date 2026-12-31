/**
 * 雅思神仙 · AI 代理 Worker（Cloudflare Workers）
 *
 * 浏览器 → 这个 Worker → CCSub（Claude，Anthropic 格式）。
 * 默认只使用请求头 X-User-API-Key（App 设置里填的 CCSub Key），
 * 不会把 Key 写进代码或日志。也可以在 Worker secret 里配置
 * AI_API_KEY；但公开部署时更推荐让用户在 App 里填自己的 Key。
 *
 * 环境变量（可选）:
 *   AI_BASE_URL  https://www.ccsub.net
 *   AI_MODEL     claude-sonnet-5-5
 *   AI_FORMAT    anthropic | openai
 */

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, x-user-api-key, x-user-realtime-key, x-user-realtime-workspace, x-user-realtime-region, x-user-realtime-model",
  "Access-Control-Max-Age": "86400"
};

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...CORS
    }
  });
}

function anthropicUrl(base) {
  const clean = String(base || "https://www.ccsub.net").replace(/\/+$/, "");
  if (clean.endsWith("/v1/messages")) return clean;
  if (clean.endsWith("/v1")) return `${clean}/messages`;
  return `${clean}/v1/messages`;
}

function openaiUrl(base) {
  const clean = String(base || "https://www.ccsub.net/api/v1").replace(/\/+$/, "");
  if (clean.endsWith("/chat/completions")) return clean;
  if (clean.endsWith("/v1")) return `${clean}/chat/completions`;
  return `${clean}/v1/chat/completions`;
}

function cleanMessages(input) {
  if (!Array.isArray(input)) throw new Error("messages must be a list");
  const out = [];
  for (const item of input.slice(0, 40)) {
    if (!item || typeof item !== "object") continue;
    if (item.role !== "user" && item.role !== "assistant") continue;
    if (typeof item.content !== "string") continue;
    out.push({ role: item.role, content: item.content.slice(0, 60000) });
  }
  if (!out.length) throw new Error("messages is empty");
  return out;
}

function upstreamError(rawText, status) {
  try {
    const data = JSON.parse(rawText);
    const error = data.error;
    if (error && typeof error === "object") return String(error.message || error.type || `upstream ${status}`);
    if (error) return String(error);
    return String(data.message || `upstream ${status}`);
  } catch {
    return String(rawText || `upstream ${status}`).slice(0, 400);
  }
}

async function handleAI(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "请求体不是 JSON", code: "BAD_REQUEST" }, 400);
  }
  let messages;
  try {
    messages = cleanMessages(body.messages);
  } catch (error) {
    return json({ ok: false, error: error.message, code: "BAD_REQUEST" }, 400);
  }

  const headerKey = (request.headers.get("X-User-API-Key") || "").trim();
  const envKey = String(env.AI_API_KEY || "").trim();
  const key = headerKey || envKey;
  if (!key) {
    return json({ ok: false, error: "还没有配置 CCSub API Key。请在 App 的「我的 → 设置 → AI 老师」里填写。", code: "NO_KEY" }, 503);
  }

  const base = String(env.AI_BASE_URL || "https://www.ccsub.net").replace(/\/+$/, "");
  const format = String(body.format || env.AI_FORMAT || "anthropic").toLowerCase() === "openai" ? "openai" : "anthropic";
  const model = String(body.model || env.AI_MODEL || "claude-sonnet-5-5").trim() || "claude-sonnet-5-5";
  const maxTokens = Math.max(16, Math.min(4000, Number(body.maxTokens) || 900));
  const system = typeof body.system === "string" ? body.system : "";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 90000);
  let upstream;
  let rawText;
  try {
    if (format === "anthropic") {
      const payload = { model, max_tokens: maxTokens, messages };
      if (system.trim()) payload.system = system;
      upstream = await fetch(anthropicUrl(base), {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": key,
          "anthropic-version": "2023-06-01",
          "accept": "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
    } else {
      const chatMessages = (system.trim() ? [{ role: "system", content: system }] : []).concat(messages);
      upstream = await fetch(openaiUrl(base), {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "authorization": `Bearer ${key}`,
          "accept": "application/json"
        },
        body: JSON.stringify({ model, messages: chatMessages, max_tokens: maxTokens }),
        signal: controller.signal
      });
    }
    rawText = await upstream.text();
  } catch (error) {
    clearTimeout(timer);
    return json({
      ok: false,
      error: error?.name === "AbortError" ? "模型思考超时了，可以再试一次。" : `连不上 AI 上游：${error?.message || "network error"}`,
      code: "UPSTREAM"
    }, 502);
  }
  clearTimeout(timer);

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return json({ ok: false, error: "AI 上游返回了无法解析的内容。", code: "BAD_UPSTREAM" }, 502);
  }

  if (!upstream.ok) {
    const message = upstreamError(rawText, upstream.status);
    const lower = message.toLowerCase();
    let code = "UPSTREAM";
    if (upstream.status === 429 || lower.includes("rate")) code = "RATE_LIMIT";
    else if (upstream.status === 401 || upstream.status === 403 || lower.includes("api key") || lower.includes("auth")) code = "AUTH";
    else if (lower.includes("quota") || lower.includes("balance") || lower.includes("credit")) code = "QUOTA";
    return json({ ok: false, error: message.slice(0, 500), code, status: upstream.status }, upstream.status === 429 ? 429 : 502);
  }

  let text = "";
  if (format === "anthropic") {
    const content = parsed.content;
    if (Array.isArray(content)) {
      text = content.filter((b) => b && b.type === "text").map((b) => String(b.text || "")).join("");
    } else if (typeof parsed.completion === "string") {
      text = parsed.completion;
    }
  } else {
    const content = parsed.choices?.[0]?.message?.content;
    if (typeof content === "string") text = content;
    else if (Array.isArray(content)) text = content.map((p) => String(p.text || "")).join("");
  }

  if (!text.trim()) {
    return json({ ok: false, error: "AI 上游没有返回文字。", code: "EMPTY_UPSTREAM" }, 502);
  }
  return json({ ok: true, text: text.trim(), model: parsed.model || model, usage: parsed.usage || {}, format });
}

async function handleRealtimeSdp(request, env) {
  let offer;
  try {
    offer = await request.text();
  } catch {
    return json({ ok: false, error: "没有收到 SDP", code: "BAD_REQUEST" }, 400);
  }
  if (!offer || offer.length > 200000) {
    return json({ ok: false, error: "SDP 为空或太大", code: "BAD_REQUEST" }, 400);
  }
  const headerKey = (request.headers.get("X-User-Realtime-Key") || "").trim();
  const key = headerKey || String(env.DASHSCOPE_API_KEY || "").trim();
  const workspace = (request.headers.get("X-User-Realtime-Workspace") || String(env.DASHSCOPE_WORKSPACE_ID || "")).trim();
  const region = (request.headers.get("X-User-Realtime-Region") || String(env.QWEN_REALTIME_REGION || "cn-beijing")).trim();
  const model = (request.headers.get("X-User-Realtime-Model") || String(env.QWEN_REALTIME_MODEL || "qwen3.8-omni-flash-realtime")).trim();
  if (!key || !workspace) {
    return json({ ok: false, error: "还没有配置实时语音：需要通义 API Key 和工作空间 ID。请在 App 的「设置 → 实时口语」里填写。", code: "NO_KEY" }, 503);
  }
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(workspace)) {
    return json({ ok: false, error: "工作空间 ID 格式不对。", code: "BAD_WORKSPACE" }, 400);
  }
  if (!["cn-beijing", "ap-southeast-1"].includes(region)) {
    return json({ ok: false, error: "实时语音地域只能是 cn-beijing 或 ap-southeast-1。", code: "BAD_REGION" }, 400);
  }
  if (!/^[A-Za-z0-9._-]{1,80}$/.test(model)) {
    return json({ ok: false, error: "实时语音模型名格式不对。", code: "BAD_MODEL" }, 400);
  }
  const target = `https://${workspace}.${region}.maas.aliyuncs.com/api/v1/webrtc/realtime?model=${encodeURIComponent(model)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const upstream = await fetch(target, {
      method: "POST",
      headers: {
        "content-type": "application/sdp",
        "accept": "application/sdp",
        "authorization": `Bearer ${key}`
      },
      body: offer,
      signal: controller.signal
    });
    const answer = await upstream.text();
    clearTimeout(timer);
    if (!upstream.ok) {
      let message = answer;
      try {
        const parsed = JSON.parse(answer);
        message = parsed.message || parsed.error?.message || parsed.error || answer;
      } catch { /* keep raw */ }
      return json({ ok: false, error: String(message).slice(0, 500), code: "UPSTREAM", status: upstream.status }, 502);
    }
    if (!/^v=0/m.test(answer)) {
      return json({ ok: false, error: "实时语音上游没有返回正确的 SDP。", code: "BAD_SDP" }, 502);
    }
    return new Response(answer, {
      status: 200,
      headers: {
        "Content-Type": "application/sdp",
        "Cache-Control": "no-store",
        ...CORS
      }
    });
  } catch (error) {
    clearTimeout(timer);
    return json({ ok: false, error: error?.name === "AbortError" ? "实时语音协商超时。" : `连不上通义实时语音：${error?.message || "network error"}`, code: "UPSTREAM" }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }
    if (url.pathname === "/api/status" && request.method === "GET") {
      return json({
        ok: true,
        hasKey: Boolean(String(env.AI_API_KEY || "").trim()),
        model: env.AI_MODEL || "claude-sonnet-5-5",
        format: env.AI_FORMAT || "anthropic",
        baseHost: (() => { try { return new URL(env.AI_BASE_URL || "https://www.ccsub.net").hostname; } catch { return ""; } })(),
        proxy: "worker"
      });
    }
    if (url.pathname === "/api/ai" && request.method === "POST") {
      return handleAI(request, env);
    }
    if (url.pathname === "/api/realtime/sdp" && request.method === "POST") {
      return handleRealtimeSdp(request, env);
    }
    if (url.pathname === "/" && request.method === "GET") {
      return json({ ok: true, service: "ielts-butterfly-ai", hint: "Frontend: /api/status and /api/ai on this origin" });
    }
    return json({ ok: false, error: "Not found", code: "NOT_FOUND" }, 404);
  }
};
