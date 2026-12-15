// Small DOM helpers shared by the screens.
import { escapeHTML } from "./core.js";

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export function icon(name, cls = "") {
  return `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}

export function toast(message, ms = 2600) {
  const root = $("#toast-root");
  if (!root) return;
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  root.appendChild(node);
  window.setTimeout(() => {
    node.style.opacity = "0";
    node.style.transform = "translateY(4px)";
    node.style.transition = "opacity .2s ease, transform .2s ease";
    window.setTimeout(() => node.remove(), 220);
  }, ms);
}

export function sourceTag(source, model = "") {
  if (source === "ai") {
    return `<span class="source-tag ai">${icon("star", "sm")}AI · ${escapeHTML(model || "Claude")}</span>`;
  }
  if (source === "local") {
    return `<span class="source-tag local">${icon("compass", "sm")}本地估算 · 非官方</span>`;
  }
  return `<span class="source-tag">${icon("compass", "sm")}本地判断</span>`;
}

function inlineMD(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/__(.+?)__/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/(^|[\s(])\*(?!\s)([^*]+)\*(?=[\s.,;:!?)]|$)/g, "$1<em>$2</em>");
}

/** Safe, tiny markdown-ish renderer for AI chat. Never injects raw HTML. */
export function mdToHtml(text) {
  const source = escapeHTML(String(text || "").replace(/\r\n/g, "\n"));
  if (!source.trim()) return "";
  const lines = source.split("\n");
  const out = [];
  let para = [];
  let listType = null;

  const flushPara = () => {
    if (para.length) {
      out.push(`<p>${para.map(inlineMD).join("<br>")}</p>`);
      para = [];
    }
  };
  const closeList = () => {
    if (listType) {
      out.push(`</${listType}>`);
      listType = null;
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    const trimmed = line.trim();
    if (!trimmed) {
      flushPara();
      closeList();
      continue;
    }
    const bullet = trimmed.match(/^[-*•]\s+(.+)$/);
    if (bullet) {
      flushPara();
      if (listType !== "ul") {
        closeList();
        out.push("<ul>");
        listType = "ul";
      }
      out.push(`<li>${inlineMD(bullet[1])}</li>`);
      continue;
    }
    const numbered = trimmed.match(/^\d+[.)]\s+(.+)$/);
    if (numbered) {
      flushPara();
      if (listType !== "ol") {
        closeList();
        out.push("<ol>");
        listType = "ol";
      }
      out.push(`<li>${inlineMD(numbered[1])}</li>`);
      continue;
    }
    const heading = trimmed.match(/^#{1,4}\s+(.+)$/);
    if (heading) {
      flushPara();
      closeList();
      out.push(`<h4>${inlineMD(heading[1])}</h4>`);
      continue;
    }
    closeList();
    para.push(trimmed);
  }
  flushPara();
  closeList();
  return out.join("");
}

export function openSheet({ title, kicker = "", body = "", footer = "", onMount = null, className = "" }) {
  const root = $("#sheet-root");
  root.innerHTML = `
    <div class="sheet-backdrop" data-sheet-backdrop>
      <section class="sheet ${className}" role="dialog" aria-modal="true" aria-label="${escapeHTML(title || "弹层")}">
        <div class="sheet-grabber"></div>
        <div class="sheet-head">
          <div>
            ${kicker ? `<div class="kicker">${escapeHTML(kicker)}</div>` : ""}
            <h2>${escapeHTML(title || "")}</h2>
          </div>
          <button class="sheet-close" type="button" data-sheet-close aria-label="关闭">${icon("close")}</button>
        </div>
        <div class="sheet-body">${body}</div>
        ${footer ? `<div class="sheet-actions">${footer}</div>` : ""}
      </section>
    </div>`;
  document.body.classList.add("no-scroll");
  const backdrop = $("[data-sheet-backdrop]", root);
  const sheet = $(".sheet", root);
  const close = () => {
    root.innerHTML = "";
    document.body.classList.remove("no-scroll");
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (event) => {
    if (event.key === "Escape") close();
  };
  document.addEventListener("keydown", onKey);
  $("[data-sheet-close]", root).addEventListener("click", close);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) close();
  });
  if (typeof onMount === "function") onMount(sheet, close);
  return close;
}

export function closeSheet() {
  const root = $("#sheet-root");
  root.innerHTML = "";
  document.body.classList.remove("no-scroll");
}

export function confirmSheet({ title = "确认一下", body = "", confirmText = "确定", cancelText = "再想想", danger = false }) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      close();
      resolve(value);
    };
    const close = openSheet({
      title,
      body: `<p class="sub">${body}</p>`,
      footer: `<button class="btn btn-secondary" type="button" data-cancel>${escapeHTML(cancelText)}</button><button class="btn ${danger ? "btn-coral" : "btn-primary"}" type="button" data-confirm>${escapeHTML(confirmText)}</button>`,
      onMount(sheet, closeFn) {
        $("[data-cancel]", sheet).addEventListener("click", () => finish(false));
        $("[data-confirm]", sheet).addEventListener("click", () => finish(true));
        // Intercepting close on backdrop/escape is not critical: the caller can
        // still proceed safely because nothing changes until resolve(true).
      }
    });
    window.setTimeout(() => {
      const root = $("#sheet-root");
      const closeBtn = root.querySelector("[data-sheet-close]");
      if (closeBtn) closeBtn.addEventListener("click", () => finish(false), { once: true });
    }, 0);
  });
}

function list(items = [], cls = "") {
  if (!items || !items.length) return "";
  return `<ul class="feedback-list ${cls}">${items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;
}

/** Shared feedback HTML for writing + speaking. */
export function feedbackHTML(feedback, { mode = "writing", source = "local", model = "" } = {}) {
  if (!feedback) return "";
  const c = feedback.criteria || {};
  const criteria = mode === "writing"
    ? [
      ["TR", c.tr ?? c.ta],
      ["CC", c.cc],
      ["LR", c.lr],
      ["GRA", c.gra]
    ]
    : [
      ["FC", c.fc],
      ["LR", c.lr],
      ["GRA", c.gra],
      ["P", c.pron ?? c.p]
    ];
  const overall = Number(feedback.overall);
  return `
    <div class="feedback">
      <div class="feedback-head">
        <div>
          <div class="kicker">${escapeHTML(feedback.headline || "老师反馈")}</div>
          <h3>${mode === "writing" ? "四项评分" : "口语反馈"}</h3>
          ${sourceTag(source, model)}
        </div>
        <div class="feedback-band"><strong>${Number.isFinite(overall) ? overall.toFixed(1) : "—"}</strong><span>练习估分</span></div>
      </div>
      <div class="criteria-grid">${criteria.map(([name, v]) => `<div class="criteria"><span>${name}</span><strong>${Number.isFinite(Number(v)) ? Number(v).toFixed(1) : "—"}</strong></div>`).join("")}</div>
      ${feedback.summary ? `<p class="sub" style="margin-top:11px">${escapeHTML(feedback.summary)}</p>` : ""}
      ${list(feedback.strengths, "good")}
      ${(feedback.improvements || []).map((item) => `<div class="improvement"><div class="issue">${escapeHTML(item.issue || "可以更好")}</div><div class="fix">${escapeHTML(item.fix || "")}</div>${item.example ? `<div class="fix" style="margin-top:4px;opacity:.85">例：${escapeHTML(item.example)}</div>` : ""}</div>`).join("")}
      ${feedback.rewrite ? `<div class="rewrite-box"><strong>可以这样说：</strong><br>${escapeHTML(feedback.rewrite)}</div>` : ""}
      ${list(feedback.next, "fix")}
      ${mode === "speaking" ? `<p class="feedback-criterion-note">发音项只根据转写和你填写的自评估算，不能替代真人考官听录音。建议回听自己的录音，确认重音、连读和语调。</p>` : `<p class="feedback-criterion-note">这是练习估分，不是官方成绩；正式考试以认证考官评分为准。</p>`}
    </div>`;
}

/** A tiny, gentle chime. Must be called from a user gesture. */
export function playChime(kind = "success") {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    const notes = kind === "gift" ? [523.25, 659.25, 783.99, 1046.5] : [659.25, 880];
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = now + index * 0.09;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.065, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.38);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.4);
    });
    window.setTimeout(() => { try { ctx.close(); } catch { /* noop */ } }, 1500);
  } catch { /* audio is optional */ }
}
