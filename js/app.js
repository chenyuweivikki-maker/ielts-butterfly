// 雅思神仙 — shell, home, 90-day plan, AI teacher, profile, settings, resources.
import {
  initState, getState, exportPayload, importPayload, resetState, updateSetup,
  setAISettings, setRealtimeSettings, setBooleanSetting, equipTheme, buyShopItem, useRepairCard,
  canRepairYesterday, getAbility, getStats, getBadgeList, todayContext,
  dateForPlanDay, tasksDoneForDay, isTaskDone, saveAIReport, clearAIHistory,
  appendAIHistory, syncFocusSkillOrder, getFocusLog, completeFocus,
  getAnswerSheet, setAnswerSheetAnswer, setWritingAnswer, clearAnswerSheetSection, restorePlacement,
  shiftPlanFromDay, completeTask, DEFAULT_AI_PROXY
} from "./store.js";
import { PLAN, TASKS, PHASES, WEEKS, phaseOf, weekOf, getDay, getTask } from "./plan.js";
import { DATA } from "./content/index.js";
import { focusDrillsFor, FOCUS_DRILLS } from "./content/focus.js";
import { STRATEGY_GROUPS, STRATEGIES, STRATEGY_SOURCES, strategyForDay, strategyGroupOf } from "./content/strategies.js";
import { EXAM_SOURCES, EXAM_KEYS, EXAM_FLOW, ANSWER_GROUPS, OFFICIAL_ANSWERS } from "./content/exam.js";
import {
  SHOP_ITEMS, THEMES, TARGET_COMBO, TARGET_SUM, TARGET_RAW, EXAM_GOAL_OVERALL, DAY_COUNT, SKILL_META, TYPE_META,
  WEEKDAYS_CN, parseISO, formatDateCN, formatDateLong, formatShortDate,
  formatMinutes, addDays, diffDays, todayISO, escapeHTML, prettyBand, wordCount
} from "./core.js";
import {
  $, icon, toast, openSheet, confirmSheet, mdToHtml, sourceTag, playChime
} from "./ui.js";
import { renderTask, leaveTask, articleSectionsHTML } from "./tasks.js";
import {
  refreshAIStatus, getAIStatus, chatWithTeacher, evaluateDailyReport,
  testAIConnection, getLocalDailyReport
} from "./ai.js";

const app = $("#app");
const view = $("#view");
const tabbar = $("#tabbar");
const ROUTE_MAIN = new Set(["home", "plan", "ai", "me"]);
const ROUTE_FOCUS = new Set(["task", "settings", "resources", "placement", "focus", "strategies", "exam", "voice"]);

let lastRoute = null;
let chatBusy = false;
let reportBusy = false;
let aiShouldScroll = false;
let aiDraft = "";
let bootAIStarted = false;
let voiceSession = null;

const esc = escapeHTML;

function routeInfo() {
  const raw = (location.hash || "#/home").replace(/^#\/?/, "");
  const parts = raw.split("/");
  let name = parts[0] || "home";
  if (!["home", "plan", "ai", "me", "task", "settings", "resources", "placement", "focus", "strategies", "exam", "voice"].includes(name)) name = "home";
  return { name, param: parts.slice(1).join("/") };
}

function diagnosticsIncomplete() {
  return TASKS.some((task) => task.diagnostic && !isTaskDone(task.id));
}

function placementTasks() {
  return TASKS.filter((task) => task.diagnostic);
}

function applyTheme() {
  const theme = getState().settings.theme || "sky";
  document.body.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  const colors = { sky: "#F2FBFF", starry: "#F7F8FF", moon: "#F4FBFF" };
  if (meta) meta.setAttribute("content", colors[theme] || colors.sky);
}

function todayContextSafe() { return todayContext(); }

function skillLabel(skill) { return SKILL_META[skill]?.label || skill; }
function abilitySkillOf(task) { return { L: "listening", R: "reading", W: "writing", S: "speaking" }[task.skill] || ""; }
function band(n) { return Number.isFinite(Number(n)) ? Number(n).toFixed(1) : "—"; }
function weakSkillNames(ability) {
  const skills = ability?.weakestSkills?.length ? ability.weakestSkills : [ability?.weakest];
  const names = skills.filter(Boolean).map(skillLabel).join("、");
  return names + (skills.length > 1 ? "（并列）" : "");
}
function typeLabel(type) { return TYPE_META[type]?.label || "学习"; }

function phasePills(currentDay) {
  return PHASES.map((p) => {
    const done = p.to < currentDay;
    const active = currentDay >= p.from && currentDay <= p.to;
    return `<span class="phase-pill ${active ? "active" : done ? "done" : ""}">${p.id} · ${esc(p.name)}</span>`;
  }).join("");
}

function renderTabbar(active) {
  if (active === null) { tabbar.innerHTML = ""; return; }
  const ctx = todayContext();
  let centerHref = "#/ai";
  let centerLabel = "复盘";
  if (ctx.mode === "active") {
    const first = ctx.day.tasks.find((task) => !isTaskDone(task.id));
    const status = tasksDoneForDay(ctx.day);
    if (first) { centerHref = `#/task/${first.id}`; centerLabel = status.done > 0 ? "继续" : "开始"; }
  } else if (ctx.mode === "before") {
    centerHref = "#/plan"; centerLabel = "计划";
  }
  const item = (name, href, iconName, label) => `
    <a class="tab-item ${active === name ? "active" : ""}" href="${href}" ${active === name ? 'aria-current="page"' : ""}>
      ${icon(iconName)}<span>${label}</span>
    </a>`;
  tabbar.innerHTML = `
    ${item("home", "#/home", "home", "今天")}
    ${item("plan", "#/plan", "plan", "计划")}
    <div class="tab-center-wrap">
      <a class="tab-center" href="${centerHref}" aria-label="${esc(centerLabel)}">${icon("play")}</a>
      <span class="tab-center-label">${esc(centerLabel)}</span>
    </div>
    ${item("ai", "#/ai", "ai", "AI 老师")}
    ${item("me", "#/me", "me", "我的")}
  `;
}

function focusTopbar(kicker, title, href, ariaLabel) {
  return `
    <div class="task-top">
      <a class="icon-btn" href="${href}" aria-label="${esc(ariaLabel || "返回")}">${icon("back")}</a>
      <div class="tt-main">
        <div class="tt-kicker">${esc(kicker)}</div>
        <div class="tt-title">${esc(title)}</div>
      </div>
    </div>`;
}

// ---------- home ----------

function homeHero(ctx, state, status, checkedIn) {
  const day = ctx.day;
  const first = day.tasks.find((task) => !task.optional && !isTaskDone(task.id));
  const active = ctx.mode === "active";
  const allDone = active && status.all;
  const startIn = diffDays(ctx.date, state.setup.startDate);
  let countValue = 0;
  let countLabel = "";
  if (ctx.mode === "before") {
    countValue = Math.max(0, startIn);
    countLabel = countValue === 1 ? "天后开始" : startIn <= 0 ? "今天开始" : "天后开始";
  } else if (ctx.examIn > 0) {
    countValue = ctx.examIn;
    countLabel = "天后考试";
  } else if (ctx.examIn === 0) {
    countValue = "今天";
    countLabel = "考试日";
  } else {
    countValue = Math.abs(ctx.examIn);
    countLabel = "天前已考试";
  }
  const kicker = ctx.mode === "before"
    ? "尚未开始 · 90 天计划"
    : ctx.mode === "after"
      ? "DAY 90+ · 主计划完成"
      : `DAY ${ctx.dayNo} / 90 · ${phaseOf(ctx.dayNo)?.name || ""}`;
  const title = ctx.mode === "before"
    ? "先看一眼 90 天路线"
    : ctx.mode === "after"
      ? (ctx.examIn === 0 ? "今天考试，稳住节奏" : "90 天主计划已经走完")
      : (ctx.examIn === 0 ? "今天考试，稳住节奏" : day.title);
  let actions = "";
  if (active) {
    if (first) {
      actions = `<a class="btn btn-white" href="#/task/${first.id}">${status.done > 0 ? "继续" : "开始"} ${icon("arrow")}</a>`;
    } else {
      actions = `<a class="btn btn-white" href="#/ai">${icon("ai")} AI 复盘</a><a class="btn btn-ghost" href="#/plan/${ctx.dayNo}">回看</a>`;
    }
  } else if (ctx.mode === "before") {
    actions = `<button class="btn btn-white" type="button" data-start-today>从今天开始 ${icon("arrow")}</button>`;
  } else {
    actions = `<a class="btn btn-white" href="#/ai">${icon("ai")} 去复盘</a>`;
  }
  const pct = status.total ? Math.round((status.done / status.total) * 100) : 0;
  const ring = active ? `
    <div class="today-ring" style="--p:${pct}">
      <span class="today-ring-label"><strong>${status.done}/${status.total}</strong><small>今日</small></span>
    </div>` : "";
  return `
    <div class="today-card ${allDone ? "done" : ""}">
      <div class="today-card-top">
        <span class="today-day">${icon("calendar")} ${esc(kicker)}</span>
        <span class="today-count">${esc(String(countValue))} ${esc(countLabel)}</span>
        <button class="today-info" type="button" data-open-day-info aria-label="今日说明">${icon("info")}</button>
      </div>
      <div class="today-card-main">
        ${ring}
        <div class="today-card-copy">
          <div class="today-kicker">${active ? "今天的重点" : ctx.mode === "before" ? "准备出发" : "计划完成"}</div>
          <h2>${esc(title)}</h2>
        </div>
      </div>
      <div class="hero-actions">${actions}</div>
      ${active ? `<div class="today-status">${checkedIn ? "今天已打卡" : allDone ? "核心完成，可以打卡" : "核心完成即可打卡"}</div>` : ""}
    </div>`;
}
function bookingBannerHTML(ctx) {
  const state = getState();
  const booking = TASKS.find((task) => task.type === "booking");
  if (!booking || isTaskDone(booking.id)) return "";
  if (ctx.date > state.setup.examDate) return "";
  const deadlinePassed = ctx.date > state.setup.registrationDeadline;
  const days = diffDays(ctx.date, state.setup.registrationDeadline);
  const deadline = deadlinePassed
    ? "报名已截止"
    : days === 0
      ? "今天是报名截止日"
      : `报名截止 ${formatShortDate(state.setup.registrationDeadline)}（还剩 ${days} 天）`;
  const note = deadlinePassed
    ? "如果系统仍放开，立即去试；同时确认是否能改到后面的场次。"
    : "还没报名也可以先学；计划可顺延，考试目标会跟着调整。报名场次请在 IDP 官网确认。";
  return `
    <a class="booking-banner ${deadlinePassed ? "urgent" : ""}" href="#/task/${booking.id}" data-booking-banner>
      <span class="booking-ico">${icon("calendar")}</span>
      <span class="grow"><span class="kicker">EXAM BOOKING · 可选</span><strong>考试 ${esc(formatShortDate(state.setup.examDate))} · 报名可以稍后</strong><small>${deadline} · ${note}</small></span>
      <span class="booking-go">${icon("right")}</span>
    </a>`;
}

function openShiftPlanSheet(missedDays, ctx) {
  const state = getState();
  const bookingTask = TASKS.find((task) => task.type === "booking");
  const bookingDone = Boolean(bookingTask && state.completedTasks[bookingTask.id]);
  const raw = ctx.raw;
  const rows = missedDays.map((day, index) => {
    const status = tasksDoneForDay(day);
    const date = dateForPlanDay(day.day);
    return `
      <label class="shift-option">
        <input type="radio" name="shift-day" value="${day.day}" ${index === 0 ? "checked" : ""} />
        <span class="shift-option-main">
          <strong>Day ${day.day} · ${esc(day.title)}</strong>
          <small>原计划 ${esc(formatShortDate(date))} · 核心 ${status.done}/${status.total} 已完成</small>
        </span>
      </label>`;
  }).join("");
  openSheet({
    title: "顺延计划",
    kicker: "RESCHEDULE",
    body: `
      <p class="sub">选一天重新接上：选好后，这一天就是今天，后面的日子整体往后顺延。之前完成的任务、打卡、金币和定位记录都不会被清空。</p>
      <div class="shift-day-list">${rows}</div>
      <label class="checkbox-row">
        <input id="shift-exam" type="checkbox" ${bookingDone ? "" : "checked"} />
        <span>考试目标日也一起顺延${bookingDone ? "（你已标记报名，默认不改；改期需先处理转考）" : "（你还没报名，默认一起顺延）"}</span>
      </label>
      <p class="sub shift-preview" id="shift-preview"></p>
      <div class="info-note" style="margin-top:9px">${icon("info")} 顺延只改计划日期，不会重置学习进度。考试日期若顺延，只是学习目标；报名前仍需在 IDP 官网确认新日期有考位。</div>
    `,
    footer: `
      <button class="btn btn-secondary" type="button" data-shift-cancel>先不顺延</button>
      <button class="btn btn-primary" type="button" data-shift-save>顺延并继续</button>
    `,
    onMount(sheet, close) {
      const preview = sheet.querySelector("#shift-preview");
      const examCheckbox = sheet.querySelector("#shift-exam");
      const updatePreview = () => {
        const selected = Number(sheet.querySelector('input[name="shift-day"]:checked')?.value || missedDays[0].day);
        const shiftDays = raw - selected;
        const newStart = addDays(state.setup.startDate, shiftDays);
        const newExam = examCheckbox?.checked ? addDays(state.setup.examDate, shiftDays) : state.setup.examDate;
        const newPlanEnd = addDays(newStart, DAY_COUNT - 1);
        let line = `Day ${selected} 会变成今天（${formatShortDate(ctx.date)}），整个计划顺延 ${shiftDays} 天。`;
        line += examCheckbox?.checked
          ? `考试目标日变为 ${formatShortDate(newExam)}。`
          : `考试目标日仍是 ${formatShortDate(newExam)}。`;
        if (!examCheckbox?.checked && newPlanEnd > newExam) line += "注意：顺延后 90 天计划会超过考试目标日。";
        if (preview) preview.textContent = line;
      };
      sheet.querySelectorAll('input[name="shift-day"]').forEach((input) => input.addEventListener("change", updatePreview));
      examCheckbox?.addEventListener("change", updatePreview);
      updatePreview();
      sheet.querySelector("[data-shift-cancel]")?.addEventListener("click", close);
      sheet.querySelector("[data-shift-save]")?.addEventListener("click", () => {
        const selected = Number(sheet.querySelector('input[name="shift-day"]:checked')?.value || missedDays[0].day);
        const res = shiftPlanFromDay(selected, { shiftExam: Boolean(examCheckbox?.checked), dateISO: ctx.date });
        if (!res.ok) { toast(res.error || "现在不能顺延。"); return; }
        close();
        toast(`已从 Day ${selected} 重新接上，计划顺延 ${res.shiftDays} 天。`);
        renderRoute();
      });
    }
  });
}

function openHomeToolsSheet(ctx, tip) {
  const state = getState();
  const ability = getAbility();
  const ai = getAIStatus();
  const day = ctx.day;
  const tipContent = strategyForDay(day, ability);
  const focusDrills = focusDrillsFor(ability, ctx.dayNo);
  const focusMinutes = focusDrills.reduce((sum, drill) => sum + drill.minutes, 0);
  const focusDone = Boolean(getFocusLog(ctx.date));
  const shiftLimit = ctx.mode === "active" ? ctx.dayNo - 1 : ctx.mode === "after" ? DAY_COUNT : 0;
  const missedShiftDays = PLAN.filter((d) => d.day <= shiftLimit && !tasksDoneForDay(d).all);
  const booking = TASKS.find((task) => task.type === "booking");
  const bookingDone = Boolean(booking && isTaskDone(booking.id));
  const bookingText = bookingDone
    ? "已完成"
    : `可选 · 目标 ${formatShortDate(state.setup.examDate)} · 截止 ${formatShortDate(state.setup.registrationDeadline)}`;
  const aiText = ai.verified
    ? `已验证 · ${ai.verifiedModel || ai.model}`
    : ai.ready
      ? "Key 已保存，未验证"
      : "本地兜底";
  const rows = (items) => `<div class="menu">${items.map((item) => `
    <${item.href ? `a class="menu-item" href="${item.href}"` : `button class="menu-item" type="button"${item.action ? ` data-menu-action="${item.action}"` : ""}`}>
      <span class="m-ico">${icon(item.icon)}</span>
      <span class="m-main"><span class="m-title">${esc(item.title)}</span><span class="m-desc">${esc(item.desc)}</span></span>
      ${icon("right", "chev")}
    </${item.href ? "a" : "button"}>`).join("")}</div>`;
  openSheet({
    title: "更多功能",
    kicker: "ALL TOOLS",
    body: `
      <p class="sub">先做今日任务；下面这些需要时再打开。</p>
      <div class="section-label" style="margin-top:12px">今天</div>
      ${rows([
        { href: "#/focus", icon: "target", title: "8.0 加练", desc: focusDone ? "今天已完成" : `${focusMinutes} 分钟 · 完成后 +10 金币` },
        { action: "shift", icon: "calendar", title: "顺延计划", desc: missedShiftDays.length ? `有 ${missedShiftDays.length} 天没完成 · 选一天重新接上` : "暂时没有漏掉的核心任务；改日期去设置" },
        { href: "#/voice", icon: "mic", title: "口语实时对练", desc: "直接说英语，小蝶老师用语音回你" },
        { href: "#/ai", icon: "ai", title: "小蝶老师", desc: aiText },
        { href: "#/strategies", icon: "compass", title: "今日攻略", desc: tipContent?.title || `${STRATEGIES.length} 条做题攻略` }
      ])}
      <div class="section-label" style="margin-top:14px">备考工具</div>
      ${rows([
        { href: "#/placement", icon: "target", title: "水平定位", desc: `听 ${band(ability.bands.listening)} · 读 ${band(ability.bands.reading)} · 写 ${band(ability.bands.writing)} · 说 ${band(ability.bands.speaking)}` },
        { href: booking ? `#/task/${booking.id}` : "#/plan/1", icon: "calendar", title: "考试报名", desc: bookingText },
        { href: "#/exam", icon: "clipboard", title: "机考流程与答卷", desc: "8 步流程、听力/阅读/写作答卷" },
        { href: "#/resources", icon: "book", title: "学习资料与真题", desc: "剑桥 21 / 20、官方免费练习" }
      ])}
      <div class="section-label" style="margin-top:14px">其他</div>
      ${rows([
        { href: "#/settings", icon: "gear", title: "设置", desc: "开始日、考试日、AI、数据备份" },
        { href: "#/me", icon: "me", title: "我的", desc: "能力、徽章、金币小铺" }
      ])}
      <div class="tip" style="margin-top:14px">
        <img class="tip-butterfly" src="./assets/butterfly.svg" alt="" />
        <div class="tip-bubble"><span class="tip-label">小蝶提醒</span>${esc(tip)}</div>
      </div>
      <p class="foot-note">练习题为原创仿真题，不是考场原题。真题请用剑桥雅思 21 / 20，详见<a href="#/resources" style="color:var(--blue-deep);font-weight:800">资料与真题</a>；考前一天看<a href="#/exam" style="color:var(--blue-deep);font-weight:800">机考流程与答卷</a>。</p>
    `,
    onMount(sheet, close) {
      sheet.querySelector('[data-menu-action="shift"]')?.addEventListener("click", () => {
        close();
        if (missedShiftDays.length) {
          openShiftPlanSheet(missedShiftDays, ctx);
        } else {
          toast("现在没有漏掉的核心任务。要整体改日期，去设置里改开始日或考试日。", 3600);
          location.hash = "#/settings";
        }
      });
    }
  });
}

function openDayInfoSheet(ctx) {
  const state = getState();
  const ability = getAbility();
  const day = ctx.day;
  const strategy = strategyForDay(day, ability);
  const tip = ctx.examIn === 0
    ? "今天考试：带齐证件，按平时节奏来，睡够比多背 20 个词重要。"
    : ctx.mode === "after"
      ? "主计划结束后，保持听力和口语手感，别在考前一天刷全新模考。"
      : day.tip;
  openSheet({
    title: "今天怎么学",
    kicker: ctx.mode === "active" ? `DAY ${ctx.dayNo} / 90` : "TODAY",
    body: `
      <p class="sub">${esc(formatDateCN(ctx.date))}</p>
      <div class="info-note" style="margin-top:12px">${icon("target")}<span>${esc(day.goal)}</span></div>
      <div class="tip" style="margin-top:14px">
        <img class="tip-butterfly" src="./assets/butterfly.svg" alt="" />
        <div class="tip-bubble"><span class="tip-label">小蝶提醒</span>${esc(tip)}</div>
      </div>
      ${strategy ? `<div class="section-label" style="margin-top:14px">今日攻略</div>
      <div class="card tight" style="margin-top:6px"><strong>${esc(strategy.title)}</strong><p class="sub" style="margin-top:4px">${esc(strategy.body)}</p></div>` : ""}
      <div class="task-actions" style="margin-top:14px"><a class="btn btn-soft btn-sm" href="#/plan/${ctx.dayNo}">看完整计划 ${icon("right")}</a></div>
    `
  });
}

function renderHome() {
  const state = getState();
  const ctx = todayContext();
  const ability = getAbility();
  const stats = getStats();
  const day = ctx.day;
  const status = tasksDoneForDay(ctx.day);
  const checkedIn = state.checkedIn.includes(ctx.date);
  const active = ctx.mode === "active";
  const shiftLimit = ctx.mode === "active" ? ctx.dayNo - 1 : ctx.mode === "after" ? DAY_COUNT : 0;
  const missedShiftDays = PLAN.filter((d) => d.day <= shiftLimit && !tasksDoneForDay(d).all);
  const focusDrills = focusDrillsFor(ability, ctx.dayNo);
  const focusMinutes = focusDrills.reduce((sum, drill) => sum + drill.minutes, 0);
  const focusDone = Boolean(getFocusLog(ctx.date));
  const tip = ctx.examIn === 0
    ? "今天考试：带齐证件，按平时节奏来。考前一晚别刷新题，睡够比多背 20 个词重要。"
    : ctx.mode === "before"
      ? "计划开始前，可以先翻翻“资料与真题”，或把开始日改成今天。"
      : ctx.mode === "after"
        ? "主计划结束后，保持听力和口语的手感，别在考前一天刷全新模考。"
        : day.tip;
  const requiredTasks = active ? day.tasks.filter((task) => !task.optional) : [];
  const unfinished = requiredTasks.filter((task) => !isTaskDone(task.id));
  const finished = requiredTasks.filter((task) => isTaskDone(task.id));
  const taskRow = (task, done) => {
    const meta = TYPE_META[task.type] || TYPE_META.article;
    return `
      <a class="lesson-row ${done ? "done" : ""} ${day.mock && !done ? "test-day" : ""}" href="#/task/${task.id}">
        <span class="task-icon tone-${meta.tone}">${icon(meta.icon)}</span>
        <span class="lesson-main"><span class="lesson-title">${esc(task.title)}</span><span class="lesson-meta">${esc(meta.label)} · ${task.minutes} 分钟</span></span>
        <span class="lesson-end">${done ? icon("check") : icon("right")}</span>
      </a>`;
  };
  const taskList = active
    ? `${unfinished.length ? `<div class="lesson-list">${unfinished.map((task) => taskRow(task, false)).join("")}</div>` : ""}
       ${finished.length ? `<details class="fold completed-fold">
         <summary><span class="fold-ico">${icon("check")}</span><span class="fold-main"><span class="fold-title">已完成 ${finished.length} 项</span><span class="fold-desc">点开可以回看</span></span>${icon("right", "chev fold-chev")}</summary>
         <div class="fold-body"><div class="lesson-list">${finished.map((task) => taskRow(task, true)).join("")}</div></div>
       </details>` : ""}`
    : `<div class="card tight"><p class="sub">${ctx.mode === "before" ? "还没有到开始日。可以在设置里把开始日改成今天。" : "主计划已经走完。现在最重要的是回顾错题和保持输出。"}</p></div>`;
  const boostRows = focusDrills.map((drill) => {
    const meta = TYPE_META[drill.task?.type] || TYPE_META.article;
    return `<a class="lesson-row ${focusDone ? "done" : ""}" href="#/focus">
      <span class="task-icon tone-${meta.tone}">${icon(meta.icon)}</span>
      <span class="lesson-main"><span class="lesson-title">${esc(drill.task?.label || drill.title)}</span><span class="lesson-meta">${esc(drill.title)} · ${drill.minutes} 分钟</span></span>
      <span class="lesson-end">${focusDone ? icon("check") : icon("right")}</span>
    </a>`;
  }).join("");

  view.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <img src="./assets/butterfly.svg" alt="" />
        <div class="brand-name">雅思神仙</div>
      </div>
      <div class="top-actions">
        <span class="chip flame" title="连续打卡">${icon("flame")}${stats.streak} 天</span>
        <span class="chip coin" title="金币">${icon("coin")}${state.coins}</span>
        <button class="icon-btn" type="button" data-open-home-tools aria-label="更多功能">${icon("cards")}</button>
      </div>
    </header>
    ${homeHero(ctx, state, status, checkedIn)}
    ${missedShiftDays.length ? `<button class="btn btn-soft btn-sm shift-home-btn" type="button" data-open-shift>${icon("calendar")} 顺延计划 · 有 ${missedShiftDays.length} 天没完成</button>` : ""}
    <div class="sec-head"><h2>${active || ctx.mode === "before" ? "今天要做" : "计划收尾"}</h2></div>
    ${taskList}
    ${focusDrills.length ? `
      <div class="sec-head home-boost-head"><h2>有余力再加练</h2><a class="sec-link" href="#/focus">${focusDone ? "已完成" : `${focusMinutes} 分钟 · +10`} ${icon("right")}</a></div>
      <div class="lesson-list">${boostRows}</div>
    ` : ""}
  `;

  view.querySelector("[data-start-today]")?.addEventListener("click", () => {
    const today = todayISO();
    const patch = { startDate: today };
    if (diffDays(today, state.setup.examDate) < 0) patch.examDate = addDays(today, DAY_COUNT);
    const res = updateSetup(patch);
    if (!res.ok) { toast(res.error); return; }
    toast("开始日已改成今天，Day 1 开始。");
    renderRoute();
  });
  view.querySelector("[data-open-shift]")?.addEventListener("click", () => openShiftPlanSheet(missedShiftDays, ctx));
  view.querySelector("[data-open-day-info]")?.addEventListener("click", () => openDayInfoSheet(ctx));
  view.querySelector("[data-open-home-tools]")?.addEventListener("click", () => openHomeToolsSheet(ctx, tip));
}


// ---------- placement ----------

function diagnosisBannerHTML(ability) {
  if (!ability.diagnosticsDone) return "";
  return `
    <a class="diagnosis-banner" href="#/placement" aria-label="查看水平定位结果">
      <span class="diag-copy">
        <span class="kicker">YOUR STARTING POINT</span>
        <strong>听 ${band(ability.bands.listening)} · 读 ${band(ability.bands.reading)} · 写 ${band(ability.bands.writing)} · 说 ${band(ability.bands.speaking)}</strong>
        <small>当前总分 ${band(ability.overall)} → 训练 8.0 / 实考 ${EXAM_GOAL_OVERALL.toFixed(1)} · 最该先补 ${esc(weakSkillNames(ability))} · 查看定位</small>
      </span>
      <span class="diag-go">${icon("right")}</span>
    </a>`;
}

function renderPlacement() {
  const state = getState();
  const ctx = todayContext();
  const ability = getAbility();
  const stats = getStats();
  const tasks = placementTasks();
  const doneCount = tasks.filter((task) => isTaskDone(task.id)).length;
  const pendingCount = tasks.length - doneCount;
  const allDone = pendingCount === 0;
  const summary = [
    "【雅思神仙 · 水平定位】",
    `日期：${ctx.date}`,
    `听力 ${band(ability.bands.listening)}｜阅读 ${band(ability.bands.reading)}｜写作 ${band(ability.bands.writing)}｜口语 ${band(ability.bands.speaking)}`,
    `综合 ${band(ability.overall)}｜训练 8.0 / 实考 ${EXAM_GOAL_OVERALL.toFixed(1)}${ability.gapOverall > 0 ? `，距训练线还差 ${band(ability.gapOverall)}` : "，已达到训练线"}`,
    `最该先补：${weakSkillNames(ability)}`,
    "这是练习估分，不是官方成绩。"
  ].join("\n");
  const cards = tasks.map((task) => {
    const done = isTaskDone(task.id);
    const meta = TYPE_META[task.type] || TYPE_META.article;
    return `
      <a class="task-card ${done ? "done" : ""}" href="#/task/${task.id}">
        <span class="task-icon tone-${meta.tone}">${icon(meta.icon)}</span>
        <span class="task-main">
          <span class="task-title">${esc(task.title)}</span>
          <span class="task-meta"><span>${esc(meta.label)}</span><i class="dot"></i><span>${task.minutes} 分钟</span><i class="dot"></i><span>+${task.coins}</span><span class="day-badge">定位测</span></span>
        </span>
        <span class="task-status">${done ? icon("check") : ""}</span>
      </a>`;
  }).join("");
  const gapPills = ["listening", "reading", "writing", "speaking"].map((skill) => `
    <div class="placement-gap ${ability.gaps[skill] > 1 ? "wide" : ""}">
      <span>${esc(skillLabel(skill))}</span>
      <strong>${band(ability.bands[skill])}</strong>
      <small>${ability.gaps[skill] > 0 ? `差 ${band(ability.gaps[skill])}` : "达标"}</small>
    </div>`).join("");
  const resultCard = `
    ${abilityCardHTML(ability)}
    <div class="card blue" style="margin-top:14px">
      <div class="kicker">YOUR NEXT MOVE</div>
      <h3 style="margin-top:4px">最该先补：${esc(weakSkillNames(ability))}</h3>
      <p class="sub" style="margin-top:5px">你的起点已经用四项摸底的实际结果替换了背景预估。之后的今日复盘、能力估算和小蝶老师，都会以这组分数为起点；每天的技能练习会先排你最该补的科目，并列的会同时标「重点」，并生成两轮可选加练（约 20 分钟）。</p>
      <div class="placement-gaps">${gapPills}</div>
      <div class="placement-actions">
        <a class="btn btn-primary btn-block" href="#/home">进入我的 90 天计划 ${icon("arrow")}</a>
        <button class="btn btn-secondary btn-sm btn-block" type="button" data-copy-placement>${icon("clipboard")} 复制定位结果</button>
      </div>
      <p class="tiny" style="margin-top:10px">把定位结果发给我，我会按你的实际四科分数重排 90 天任务表和针对性内容。</p>
    </div>
    <p class="foot-note">四个摸底任务已经计入 Day 1–2 的进度。定位结果只保存在本机；这是练习估分，不是官方成绩。</p>`;
  const introCard = `
    <div class="card blue" style="margin-top:14px">
      <div class="kicker">PLACEMENT FIRST</div>
      <h2 style="margin-top:4px">4 项定位测 · 约 90 分钟</h2>
      <p class="sub" style="margin-top:4px">听力、阅读、口语、写作各一项，可以分两次做完。先测出真实起点，再进入 90 天计划；全部完成前，不用背景预设分替你估分。</p>
      <div class="placement-progress" aria-hidden="true"><i style="width:${tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0}%"></i></div>
      <div class="tiny" style="margin-top:7px">已完成 ${doneCount} / ${tasks.length} · 还差 ${pendingCount} 项</div>
    </div>
    <button class="btn btn-ghost btn-sm btn-block" type="button" data-restore-placement style="margin-top:9px">${icon("upload")} 我已经测过 · 恢复上次定位成绩</button>
    <div class="sec-head"><h2>定位测</h2><span class="tiny">建议先听读，写作放最后</span></div>
    <div class="task-list">${cards}</div>
    <div class="tip">
      <img class="tip-butterfly" src="./assets/butterfly.svg" alt="" />
      <div class="tip-bubble"><span class="tip-label">小蝶老师</span>先做听力和阅读（约 35 分钟），再做口语和写作。写作需要一整块 40 分钟，别拆碎。中途退出没关系，进度会保存。</div>
    </div>
    <p class="foot-note">测试进度和结果只保存在本机。全部完成后才会出现四科估分和 90 天计划入口。</p>`;

  view.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <img src="./assets/butterfly.svg" alt="" />
        <div><div class="brand-name">雅思神仙</div><div class="brand-sub">90 天 · 训练 8.0 / 实考 7.5</div></div>
      </div>
      <div class="top-actions">
        <span class="chip flame" title="连续打卡">${icon("flame")}${stats.streak} 天</span>
        <span class="chip coin" title="金币">${icon("coin")}${state.coins}</span>
        <a class="icon-btn" href="#/settings" aria-label="设置">${icon("gear")}</a>
      </div>
    </header>
    <section class="home-top">
      <div class="hello">
        <div class="home-date">${allDone ? "定位完成" : "先测后学"}</div>
        <h1 class="home-title">${allDone ? "你的起点已经测出来了" : "先测出你的雅思起点"}</h1>
      </div>
    </section>
    <div class="placement-ai-link"><button class="text-link" type="button" data-open-ai-setup>${icon("ai")} 连接 AI 老师 · 可选，用 Claude 看定位测</button><a class="text-link" href="#/strategies">${icon("compass")} 先看 ${STRATEGIES.length} 条做题攻略</a><a class="text-link" href="#/exam">${icon("clipboard")} 机考流程与答卷</a><a class="text-link" href="#/resources">${icon("book")} 资料与真题</a></div>
    ${bookingBannerHTML(ctx)}
    ${allDone ? resultCard : introCard}
  `;

  view.querySelector("[data-copy-placement]")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(summary);
      toast("定位结果已复制，可以发给老师。");
    } catch {
      toast("复制失败，可以截图结果页。");
    }
  });
  view.querySelector("[data-restore-placement]")?.addEventListener("click", openRestorePlacementSheet);
}


// ---------- optional daily focus ----------

function focusCardHTML(ability, ctx) {
  const drills = focusDrillsFor(ability, ctx.dayNo);
  if (!drills.length) return "";
  const done = Boolean(getFocusLog(ctx.date));
  const total = drills.reduce((sum, drill) => sum + drill.minutes, 0);
  const skillNames = [...new Set(drills.map((drill) => drill.skill))].map(skillLabel).join(" + ");
  const meta = SKILL_META[drills[0].skill];
  return `
    <a class="focus-card ${done ? "done" : ""}" href="#/focus">
      <span class="focus-ico">${icon(meta.icon)}</span>
      <span class="grow">
        <span class="kicker">8.0 BOOST · ${esc(skillNames)}</span>
        <strong>${esc(drills.map((drill) => drill.title).join(" + "))}</strong>
        <small>${total} 分钟 · ${done ? "今天已完成" : "完成后 +10 金币"}</small>
      </span>
      ${icon("right")}
    </a>`;
}

function strategyCardHTML(day, ability) {
  const tip = strategyForDay(day, ability);
  if (!tip) return "";
  const group = strategyGroupOf(tip) || STRATEGY_GROUPS[0];
  return `
    <a class="strategy-card" href="#/strategies">
      <span class="strategy-ico">${icon(group.icon || "compass")}</span>
      <span class="grow">
        <span class="kicker">TODAY'S EXAM TIP · ${esc(group.label)}${tip.fieldNote ? " · 小红书经验" : ""}</span>
        <strong>${esc(tip.title)}</strong>
        <small>${esc(tip.body)}</small>
      </span>
      ${icon("right")}
    </a>`;
}

function dayStrategyHTML(day, ability) {
  const tip = strategyForDay(day, ability);
  if (!tip) return "";
  const group = strategyGroupOf(tip) || STRATEGY_GROUPS[0];
  return `
    <div class="day-strategy">
      <div class="between" style="align-items:flex-start;gap:8px">
        <div><div class="kicker">DAY STRATEGY · ${esc(group.label)}${tip.fieldNote ? " · 小红书经验" : ""}</div><strong>${esc(tip.title)}</strong></div>
        <a class="sec-link" href="#/strategies">全部 ${STRATEGIES.length} 条 ${icon("right")}</a>
      </div>
      <p>${esc(tip.body)}</p>
    </div>`;
}

function focusTargetTask(drill) {
  if (!drill?.task) return null;
  return TASKS.find((task) => task.type === drill.task.type && task.ref === drill.task.ref) || null;
}

function renderFocus() {
  const ability = getAbility();
  const ctx = todayContext();
  const drills = focusDrillsFor(ability, ctx.dayNo);
  if (!drills.length) {
    view.innerHTML = `
      ${focusTopbar("8.0 BOOST", "8.0 加练", "#/home", "返回今日")}
      <div class="task-body">
        <div class="card"><h1>先完成定位测</h1><p class="sub">四项定位测完成后，才会按你最弱的两科生成每天两轮的 8.0 加练。</p><a class="btn btn-primary btn-sm" href="#/placement">去定位测</a></div>
      </div>`;
    return;
  }
  const done = getFocusLog(ctx.date);
  const total = drills.reduce((sum, drill) => sum + drill.minutes, 0);
  const skillNames = [...new Set(drills.map((drill) => drill.skill))].map(skillLabel).join(" + ");
  const cards = drills.map((drill, index) => {
    const meta = SKILL_META[drill.skill];
    const target = focusTargetTask(drill);
    return `
      <div class="card focus-drill" style="margin-top:12px">
        <div class="article-meta">
          <span class="type-pill">${icon(meta.icon)}${esc(meta.label)}</span>
          <span class="pill">${icon("clock")}${drill.minutes} 分钟</span>
        </div>
        <h2 style="margin-top:8px">${index + 1}. ${esc(drill.title)}</h2>
        ${target ? `<a class="focus-target" href="#/task/${target.id}">
          <span class="focus-target-ico">${icon(meta.icon)}</span>
          <span class="focus-target-main"><span class="kicker">具体任务</span><strong>${esc(drill.task?.label || target.title)}</strong><small>${esc(drill.task?.note || "点开做完整题目。")}</small></span>
          ${icon("right")}
        </a>` : `<div class="info-note" style="margin-top:10px">${icon("info")} 这轮暂时没有匹配到具体任务，请先看下面的练习方法。</div>`}
        <details class="fold" style="margin-top:10px">
          <summary>
            <span class="fold-ico">${icon("compass")}</span>
            <span class="fold-main"><span class="fold-title">怎么做</span><span class="fold-desc">${esc(drill.why)}</span></span>
            ${icon("right", "chev fold-chev")}
          </summary>
          <div class="fold-body">
            <ol class="focus-steps">${drill.steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>
            <div class="card blue" style="margin-top:12px">
              <div class="kicker">TODAY'S WIN</div>
              <p class="sub" style="margin-top:5px">${esc(drill.win)}</p>
            </div>
          </div>
        </details>
      </div>`;
  }).join("");
  view.innerHTML = `
    ${focusTopbar("8.0 BOOST", "8.0 加练", "#/home", "返回今日")}
    <div class="task-body">
      <div class="task-heading">
        <div class="article-meta">
          <span class="type-pill">${icon("target")}${esc(skillNames)}</span>
          <span class="pill">${icon("clock")}${total} 分钟</span>
          <span class="pill">${icon("coin")}+10</span>
          <span class="pill">${icon("book")}${FOCUS_DRILLS.length} 个具体任务</span>
        </div>
        <h1>8.0 双科加练</h1>
        <p class="sub">每轮点开一个具体任务；两轮都做完，再回这里领 +10。核心任务优先，时间不够可以不做加练。</p>
      </div>
      ${done ? `<div class="info-note" style="margin-bottom:12px">${icon("check")} 今天已经完成这次 8.0 加练。可以做，但不用重复领金币。</div>` : ""}
      ${cards}
      ${!done ? `<div class="task-sticky-action"><div class="task-actions"><button class="btn btn-primary btn-block" type="button" data-complete-focus>${icon("check")} 完成 8.0 加练 +10 金币</button></div></div>` : ""}
      <p class="foot-note">这是 8.0 训练线的额外加练（每天两轮，共 ${total} 分钟），不替代 90 天核心任务，也不影响打卡。训练线 8.0 建议每天完成；时间不够时优先完成核心任务。</p>
    </div>`;
  view.querySelector("[data-complete-focus]")?.addEventListener("click", () => {
    const res = completeFocus(ctx.date, drills.map((drill) => drill.id));
    if (!res.ok) { toast(res.error || "现在还不能完成"); return; }
    if (!res.already && getState().settings.sound) playChime("success");
    toast(res.already ? "今天的 8.0 加练已经完成了。" : "8.0 加练完成，+10 金币。");
    renderRoute({ keepScroll: true });
  });
}

// ---------- plan ----------

function planDayCell(day, ctx, selected, today) {
  const date = dateForPlanDay(day.day);
  const allDone = day.tasks.filter((task) => !task.optional).every((task) => isTaskDone(task.id));
  const isToday = ctx.mode === "active" && day.day === ctx.dayNo;
  const isPast = date < today;
  const classes = ["day-cell"];
  if (allDone) classes.push("done");
  if (isToday) classes.push("today");
  if (isPast && !allDone) classes.push("missed");
  if (!allDone && !isToday && !isPast) classes.push("future");
  if (day.mock) classes.push("mock");
  if (day.day === selected) classes.push("selected");
  const dow = WEEKDAYS_CN[parseISO(date).getDay()];
  return `<a class="${classes.join(" ")}" href="#/plan/${day.day}" aria-label="第 ${day.day} 天，${esc(day.title)}，${allDone ? "已完成" : isToday ? "今天" : isPast ? "未完成" : "未来"}">
    ${day.mock ? `<span class="marker"></span>` : ""}
    <span>${day.day}</span><span class="dow">${esc(dow)}</span>
  </a>`;
}

function planDetail(day, ctx, state, today) {
  const date = dateForPlanDay(day.day);
  const ability = getAbility();
  const allDone = day.tasks.filter((task) => !task.optional).every((task) => isTaskDone(task.id));
  const first = day.tasks.find((task) => !task.optional && !isTaskDone(task.id));
  const isToday = ctx.mode === "active" && day.day === ctx.dayNo;
  const isPast = date < today;
  const label = isToday ? (allDone ? "回看 AI 复盘" : day.tasks.some((t) => isTaskDone(t.id)) ? "继续这一天" : "开始这一天") : isPast ? (allDone ? "已完成" : "补学这一天") : (allDone ? "已完成" : "提前学");
  const action = !allDone && first
    ? `<a class="btn btn-primary btn-sm" href="#/task/${first.id}">${icon("play")} ${esc(label)}</a>`
    : (isToday && allDone ? `<a class="btn btn-soft btn-sm" href="#/ai">${icon("ai")} ${esc(label)}</a>` : `<span class="source-tag local">${icon("check")}已完成</span>`);
  const tasks = day.tasks.map((task) => {
    const done = isTaskDone(task.id);
    const meta = TYPE_META[task.type] || TYPE_META.article;
    return `<div class="task-mini ${done ? "done" : ""}"><span>${icon(done ? "check" : meta.icon)}</span><span class="grow">${esc(task.title)}</span>${task.optional ? `<span class="day-badge">可选</span>` : ""}${ability.diagnosticsDone && (ability.weakestSkills || [ability.weakest]).includes(abilitySkillOf(task)) ? `<span class="day-badge focus">重点</span>` : ""}<span class="tiny">${task.minutes} 分钟</span></div>`;
  }).join("");
  return `
    <div class="day-detail" id="plan-detail">
      <div class="dd-top">
        <div>
          <div class="article-meta"><span class="kicker">DAY ${day.day} / 90</span>${day.mock ? `<span class="day-badge">${icon("flag")}真题日</span>` : ""}</div>
          <h3>${esc(day.title)}</h3>
          <div class="goal">${esc(day.goal)}</div>
        </div>
        ${allDone ? `<span class="task-status" style="background:linear-gradient(135deg,#85dbc9,#4cb7a1);border-color:transparent;color:#fff">${icon("check")}</span>` : ""}
      </div>
      <div class="tiny" style="margin-top:7px">${esc(formatDateCN(date))} · 共 ${day.totalMinutes} 分钟</div>
      <div style="margin-top:10px">${tasks}</div>
      ${dayStrategyHTML(day, ability)}
      <div class="tip-line">${icon("compass")} ${esc(day.tip)}</div>
      ${!isToday && !allDone ? `<div class="info-note" style="margin-top:10px;font-size:11.5px">这一天不是今天：完成任务会计入总进度和金币，但不会补当天的连续打卡。</div>` : ""}
      <div class="dd-actions">${action}${allDone && isToday ? `<a class="btn btn-secondary btn-sm" href="#/task/${day.tasks[0].id}">回看任务</a>` : ""}</div>
    </div>`;
}

function renderPlan() {
  const route = routeInfo();
  const state = getState();
  const ctx = todayContext();
  const ability = getAbility();
  const today = ctx.date;
  const currentDay = ctx.mode === "active" ? ctx.dayNo : ctx.mode === "after" ? DAY_COUNT : 1;
  const selected = Math.min(DAY_COUNT, Math.max(1, Number(route.param) || currentDay));
  const stats = getStats();
  const currentPhase = phaseOf(currentDay) || PHASES[0];
  const totalTasks = TASKS.length;
  const progressPct = totalTasks ? Math.round((stats.tasks / totalTasks) * 100) : 0;
  const currentWeek = weekOf(currentDay);
  const selectedWeek = weekOf(selected);
  const selectedDay = getDay(selected) || getDay(1);
  const planEnd = dateForPlanDay(DAY_COUNT);
  const bufferDays = Math.max(0, diffDays(planEnd, state.setup.examDate) - 1);
  const weeksHTML = WEEKS.map((week) => {
    const days = PLAN.filter((d) => d.day >= week.from && d.day <= week.to);
    const testWeek = days.some((d) => d.mock);
    const current = currentWeek?.id === week.id ? "current" : "";
    const open = week.id === currentWeek?.id || week.id === selectedWeek?.id;
    return `
      <details class="week-block ${current} ${testWeek ? "test-week" : ""}" ${open ? "open" : ""}>
        <summary class="week-head">
          <div><div class="week-label">WEEK ${week.id}</div><div class="week-title">${esc(week.title)}</div><div class="week-focus">${esc(week.focus)}</div></div>
          <span class="week-chev">${icon("right")}</span>
        </summary>
        <div class="day-grid">${days.map((d) => planDayCell(d, ctx, selected, today)).join("")}</div>
      </details>`;
  }).join("");

  view.innerHTML = `
    <div class="page-head">
      <div class="kicker">THE 90-DAY ROUTE</div>
      <h1>90 天飞升路线</h1>
      <p class="sub">前 5 周主攻听说读，第 36 天起集中写作；每天单词不断。漏掉的一天会显示在日历里。</p>
    </div>
    <div class="plan-summary">
      <div class="plan-top">${icon("compass")} 当前阶段 · ${currentPhase.id} ${esc(currentPhase.name)}</div>
      <h2>${esc(currentPhase.subtitle)}</h2>
      <p class="sub">Day ${currentDay} / 90 · 考试日 ${esc(formatDateLong(state.setup.examDate))} · ${esc(state.setup.examCity || "成都")}</p>
      <div class="plan-progress">
        <div class="bar"><i style="width:${progressPct}%"></i></div>
        <div class="meta"><span>已完成 ${stats.tasks} / ${totalTasks} 个任务</span><span>${progressPct}%</span></div>
      </div>
    </div>
    ${planDetail(selectedDay, ctx, state, today)}
    <div class="sec-head"><h2>13 周路线</h2><span class="sec-link-group"><a class="sec-link" href="#/exam">机考流程</a><a class="sec-link" href="#/resources">资料与真题 ${icon("right")}</a></span></div>
    ${weeksHTML}
    <p class="foot-note">Day 31/45/59/73/87 是周六全真考核；其余日子按当天任务学习。考核可拆成上午/下午，但不建议提前看答案。</p>
  `;
}


// ---------- AI teacher ----------

const QUICK_PROMPTS = [
  "我现在离 8.0 还差什么？",
  "分析我最该先补的弱项",
  "用英文追问我 3 个 Part 3 问题",
  "今天怎么复盘？",
  "明天怎么学？"
];

function aiMessageHTML(message) {
  if (message.role === "user") {
    return `<div class="msg user"><p>${esc(message.content)}</p></div>`;
  }
  const error = message.error ? `<span> · ${esc(message.error)}</span>` : "";
  return `<div class="msg assistant">${mdToHtml(message.content)}
    <div class="msg-meta">${sourceTag(message.source || "local", message.model || "")}${error}</div>
  </div>`;
}

function aiGreetingHTML(status, ctx) {
  const progress = tasksDoneForDay(ctx.day);
  const intro = status.verified
    ? `我是小蝶老师，已经接通并验证 **${esc(status.verifiedModel || status.model)}**。今天是 Day ${ctx.mode === "active" ? ctx.dayNo : ctx.mode === "after" ? "90+" : "1"}《${esc(ctx.day.title)}》，今日任务 ${progress.done}/${progress.total} 项。\n\n你可以让我：\n- 看今天的进度和最该补的弱项\n- 精批一段写作或口语转写\n- 用英文追问你的 Part 3\n\nAI 评分是练习参考，不是官方成绩；口语发音我只能从文字间接判断。`
    : status.ready
      ? `我是小蝶老师。Key 已保存，但还没点「保存并测试」验证。你可以直接问我；成功后我会记住已验证状态。今天是 Day ${ctx.mode === "active" ? ctx.dayNo : ctx.mode === "after" ? "90+" : "1"}《${esc(ctx.day.title)}》，今日任务 ${progress.done}/${progress.total} 项。`
      : `我是小蝶老师。现在还没接通 AI，我先用本地判断陪你。今天是 Day ${ctx.mode === "active" ? ctx.dayNo : ctx.mode === "after" ? "90+" : "1"}《${esc(ctx.day.title)}》，今日任务 ${progress.done}/${progress.total} 项。\n\n接上 CCSub 后，我可以按四项标准看你的作文、口语转写，并给出逐句改写。现在也可以问我进度、弱项和今天怎么复盘。`;
  return `<div class="msg assistant">${mdToHtml(intro)}<div class="msg-meta"><span class="source-tag">本地问候</span></div></div>`;
}

function reportHTML(report, stored, status, ctx) {
  const source = report.source || "local";
  const canGenerate = status.ready;
  const button = canGenerate
    ? `<button class="btn btn-secondary btn-sm" type="button" data-generate-report ${reportBusy ? "disabled" : ""}>${reportBusy ? `<span class="typing"><i></i><i></i><i></i></span> 复盘生成中…` : stored?.source === "ai" ? `${icon("refresh")} 重新生成 AI 复盘` : `${icon("ai")} 让 AI 老师复盘今天`}</button>`
    : `<button class="btn btn-secondary btn-sm" type="button" data-open-ai-setup>${icon("gear")} 连接 AI 老师</button>`;
  return `
    <div class="card report-card">
      <div class="between" style="align-items:flex-start">
        <div><div class="kicker">TODAY'S REVIEW</div><h3>今日复盘</h3></div>
        ${sourceTag(source, report.model || "")}
      </div>
      <h3 style="margin-top:8px">${esc(report.headline || "今天的复盘")}</h3>
      <p class="report-line">${esc(report.today || "")}</p>
      ${report.error && source !== "ai" ? `<div class="warning-note" style="margin-top:10px">${icon("info")} ${esc(report.error)}</div>` : ""}
      <details class="report-details">
        <summary>完整复盘：做得好的 / 还要补的 / 明天先做</summary>
        ${(report.wins || []).length ? `<div class="section-label" style="margin-top:10px">${icon("star")} 做得好的</div><ul>${report.wins.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${(report.gaps || []).length ? `<div class="section-label" style="margin-top:10px">${icon("compass")} 还要补的</div><ul>${report.gaps.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${(report.tomorrow || []).length ? `<div class="section-label" style="margin-top:10px">${icon("arrow")} 明天先做</div><ul>${report.tomorrow.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${report.encouragement ? `<p class="sub" style="margin-top:10px">${esc(report.encouragement)}</p>` : ""}
      </details>
      <div class="task-actions" style="margin-top:12px">${button}</div>
    </div>`;
}

function openRestorePlacementSheet() {
  const baseline = getState().setup.baseline || {};
  const fields = [
    ["listening", "听力", baseline.listening],
    ["reading", "阅读", baseline.reading],
    ["writing", "写作", baseline.writing],
    ["speaking", "口语", baseline.speaking]
  ];
  openSheet({
    title: "恢复上次定位成绩",
    kicker: "ALREADY TESTED?",
    body: `
      <p class="sub">如果你已经在别的浏览器或设备做完四项定位，把当时的四科成绩填进来，就可以跳过重测。只填真实成绩；恢复后会把四项定位测标记为已完成。</p>
      <div class="form-grid" style="margin-top:12px">
        ${fields.map(([id, label, value]) => `<div class="form-field"><label for="restore-${id}">${label}</label><select id="restore-${id}">${bandOptions(Number(value) || 6)}</select></div>`).join("")}
      </div>
      <div class="info-note" style="margin-top:12px">${icon("info")} 恢复后 App 会按这四科重新排每日顺序；之后新的模考或评分会覆盖这里的记录。不会重复发定位测金币。</div>
    `,
    footer: `
      <button class="btn btn-secondary" type="button" data-restore-cancel>先不恢复</button>
      <button class="btn btn-primary" type="button" data-restore-save>恢复并继续</button>
    `,
    onMount(sheet, close) {
      sheet.querySelector("[data-restore-cancel]")?.addEventListener("click", close);
      sheet.querySelector("[data-restore-save]")?.addEventListener("click", () => {
        const scores = {};
        for (const [skill] of fields) {
          scores[skill] = Number(sheet.querySelector(`#restore-${skill}`)?.value);
        }
        const res = restorePlacement(scores);
        if (!res.ok) { toast(res.error || "四科分数都要填。"); return; }
        close();
        toast("已恢复定位成绩。");
        renderRoute({ keepScroll: true });
      });
    }
  });
}

function openAISetupSheet() {
  const ai = getState().settings.ai;
  const status = getAIStatus();
  openSheet({
    title: "连接 AI 老师",
    kicker: "CLAUDE VIA CCSUB",
    className: "ai-setup-sheet",
    body: `
      <p class="sub">把 CCSub API Key 粘在这里。Key 只保存在当前设备，不会写进项目文件；请求会通过代理转发给你的个人账号。</p>
      <div class="status-line ${status.verified ? "online" : "offline"}" style="margin-top:10px">${icon(status.verified ? "check" : "info")} ${status.verified ? `已验证 · ${esc(status.verifiedModel || status.model)}` : status.ready ? "Key 已保存，但还没测试；点「保存并测试」" : `未连接 · ${esc(status.reason || "还没有 AI 代理或 Key")}`}</div>
      <div class="form-field" style="margin-top:12px">
        <label for="sheet-ai-key">CCSub API Key</label>
        <input id="sheet-ai-key" type="password" placeholder="${status.hasStoredKey ? "本机已保存，留空则不修改" : "sk-..."}" autocomplete="off" spellcheck="false" />
        <p class="hint" style="display:flex; align-items:center; justify-content:space-between; gap:8px">不要发到聊天窗口；只在这个弹窗或设置页里粘贴。<button class="text-link" type="button" data-paste-ai-key>从剪贴板粘贴</button></p>
      </div>
      <div class="form-field">
        <label for="sheet-ai-proxy">AI 代理地址</label>
        <input id="sheet-ai-proxy" type="url" value="${esc(ai.proxyUrl || "")}" placeholder="https://ielts-butterfly-ai.pages.dev" autocomplete="off" />
        <p class="hint">公网版必须通过代理访问 CCSub（CCSub 不允许浏览器直接跨域），填 Pages 或自定义代理根地址，不要加 /api/ai。</p>
      </div>
      <label class="checkbox-row"><input type="checkbox" id="sheet-ai-enabled" ${ai.enabled ? "checked" : ""} /> <span>启用 AI 老师</span></label>
      <div class="info-note" data-ai-test-result hidden style="margin-top:10px"></div>
      <p class="tiny" style="margin-top:9px">没有 Key 也能继续用本地估分；接通后，写作、口语和每日复盘会改用 Claude。</p>
    `,
    footer: `
      <button class="btn btn-secondary" type="button" data-ai-sheet-save>保存</button>
      <button class="btn btn-primary" type="button" data-ai-sheet-test>保存并测试</button>
    `,
    onMount(sheet, close) {
      const errorBox = sheet.querySelector("[data-ai-test-result]");
      const showError = (message) => {
        if (!errorBox) return;
        errorBox.hidden = !message;
        errorBox.textContent = message || "";
      };
      const save = async (test) => {
        showError("");
        const current = getState().settings.ai;
        const key = sheet.querySelector("#sheet-ai-key")?.value?.trim() || "";
        const proxyUrl = sheet.querySelector("#sheet-ai-proxy")?.value?.trim() || "";
        const enabled = Boolean(sheet.querySelector("#sheet-ai-enabled")?.checked);
        setAISettings({
          enabled,
          model: current.model,
          format: current.format,
          proxyUrl,
          apiKey: key || current.apiKey
        });
        await refreshAIStatus(true);
        if (!test) {
          toast("AI 设置已保存。");
          close();
          renderRoute({ keepScroll: true });
          return;
        }
        const st = getAIStatus();
        if (!st.ready) {
          const message = st.reason || "AI 还没接通。";
          showError(message);
          toast(message);
          return;
        }
        try {
          toast("正在测试连接…", 1800);
          const res = await testAIConnection();
          toast(`连接成功 · ${res?.model || st.model || "OK"}`, 3000);
          close();
          renderRoute({ keepScroll: true });
        } catch (error) {
          const message = `连接失败：${String(error?.message || "未知错误").slice(0, 140)}`;
          showError(message);
          toast(message, 4200);
        }
      };
      sheet.querySelector("[data-ai-sheet-save]")?.addEventListener("click", () => save(false));
      sheet.querySelector("[data-ai-sheet-test]")?.addEventListener("click", () => save(true));
      sheet.querySelector("[data-paste-ai-key]")?.addEventListener("click", async () => {
        try {
          const text = String(await navigator.clipboard.readText() || "").trim();
          if (!text) { toast("剪贴板里没有内容。"); return; }
          const input = sheet.querySelector("#sheet-ai-key");
          if (input) input.value = text;
          toast("已粘贴到密码框，点「保存并测试」。");
        } catch {
          toast("没拿到剪贴板，请长按输入框手动粘贴。");
        }
      });
      sheet.querySelector("#sheet-ai-key")?.focus();
      sheet.querySelectorAll("input").forEach((input) => {
        input.addEventListener("keydown", (event) => {
          if (event.key !== "Enter") return;
          event.preventDefault();
          save(true);
        });
      });
    }
  });
}

function renderAIView() {
  const state = getState();
  const ctx = todayContext();
  const ability = getAbility();
  const status = getAIStatus();
  const stored = state.aiReports[ctx.date];
  const report = stored || getLocalDailyReport();
  const history = state.aiHistory.slice(-30);
  const hasHistory = history.length > 0;

  view.innerHTML = `
    <div class="page-head">
      <div class="kicker">YOUR IELTS TEACHER</div>
      <div class="ai-head" style="padding-top:3px">
        <div class="ai-avatar"><img src="./assets/butterfly.svg" alt="" /></div>
        <div class="grow">
          <h2>小蝶老师</h2>
          <p class="sub">${status.verified ? "Claude via CCSub · 已验证" : status.ready ? "Claude via CCSub · Key 已保存，未验证" : "本地判断模式 · 还没有接通 AI"}</p>
          <div class="ai-status ${status.verified ? "online" : ""}"><span class="dot"></span>${status.verified ? `${esc(status.verifiedModel || status.model)} · 真话，不哄你` : status.ready ? "点「保存并测试」确认连接" : `${esc(status.reason || "AI 未连接")} · 现在用本地规则`}</div>
        </div>
        <a class="icon-btn" href="#/settings" aria-label="AI 设置">${icon("gear")}</a>
      </div>
    </div>
    <a class="voice-entry" href="#/voice">
      <span class="voice-entry-orb">${icon("mic")}</span>
      <span class="grow"><span class="kicker">REALTIME VOICE</span><strong>直接跟小蝶老师说英语</strong><small>不强制转写，老师用语音回你</small></span>
      ${icon("right")}
    </a>
    ${reportHTML(report, stored, status, ctx)}
    <div class="sec-head">
      <h2>和小蝶老师聊聊</h2>
      ${hasHistory ? `<button class="sec-link" type="button" data-clear-chat>清空对话</button>` : ""}
    </div>
    <div class="quick-prompts">
      ${QUICK_PROMPTS.map((prompt) => `<button class="quick-prompt" type="button" data-quick="${esc(prompt)}" ${chatBusy ? "disabled" : ""}>${esc(prompt)}</button>`).join("")}
    </div>
    <div class="chat-list" data-chat-list>
      ${hasHistory ? history.map(aiMessageHTML).join("") : aiGreetingHTML(status, ctx)}
      ${chatBusy ? `<div class="msg assistant" data-typing><span class="typing"><i></i><i></i><i></i></span><div class="msg-meta">${status.ready ? "AI 正在想…" : "本地判断中…"}</div></div>` : ""}
    </div>
    <div class="chat-composer">
      ${!status.ready ? `<div class="chat-disabled-note">${icon("info")}<span>AI 还没接通：${esc(status.reason || "在设置里填 CCSub Key / 代理地址")}。现在会用本地建议。 <a class="text-link" href="#/settings">去设置</a></span></div>` : ""}
      <div class="composer-box">
        <textarea data-ai-input rows="1" placeholder="${status.ready ? "问小蝶老师：今天学什么、怎么改这一句…" : "先问本地判断：今天怎么复盘、最该补什么…"}" ${chatBusy ? "disabled" : ""}>${esc(aiDraft)}</textarea>
        <button class="composer-send" type="button" data-ai-send aria-label="发送" ${chatBusy || !aiDraft.trim() ? "disabled" : ""}>${icon("send")}</button>
      </div>
    </div>`;

  const input = view.querySelector("[data-ai-input]");
  const sendBtn = view.querySelector("[data-ai-send]");
  const updateSend = () => {
    aiDraft = input?.value || "";
    if (sendBtn) sendBtn.disabled = chatBusy || !aiDraft.trim();
  };
  input?.addEventListener("input", updateSend);
  input?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey) && !sendBtn?.disabled) {
      event.preventDefault();
      sendBtn?.click();
    }
  });
  sendBtn?.addEventListener("click", () => {
    const text = input?.value || "";
    if (chatBusy || !text.trim()) return;
    sendAIMessage(text);
  });
  view.querySelectorAll("[data-quick]").forEach((button) => {
    button.addEventListener("click", () => sendAIMessage(button.dataset.quick));
  });
  view.querySelector("[data-generate-report]")?.addEventListener("click", generateAIReport);
  view.querySelector("[data-clear-chat]")?.addEventListener("click", clearAIChat);
  if (aiShouldScroll) {
    aiShouldScroll = false;
    requestAnimationFrame(() => {
      const list = view.querySelector("[data-chat-list]");
      list?.lastElementChild?.scrollIntoView({ behavior: "smooth", block: "end" });
    });
  }
}

async function sendAIMessage(text) {
  const content = String(text || "").trim();
  if (!content || chatBusy) return;
  aiDraft = "";
  appendAIHistory({ role: "user", content, source: "user" });
  chatBusy = true;
  aiShouldScroll = true;
  renderAIView();
  const payload = getState().aiHistory.slice(-16).map((m) => ({ role: m.role, content: m.content }));
  let result;
  try {
    result = await chatWithTeacher(payload);
  } catch (error) {
    result = { text: "老师这边暂时没有回应。先完成今天最小的一项任务，或者检查一下 AI 设置。", source: "local", model: "", error: String(error?.message || "AI 请求失败") };
  }
  appendAIHistory({
    role: "assistant", content: result.text, source: result.source || "local",
    model: result.model || "", error: result.error || ""
  });
  chatBusy = false;
  if (routeInfo().name === "ai") {
    aiShouldScroll = true;
    renderAIView();
  } else {
    aiShouldScroll = false;
  }
}

async function generateAIReport() {
  if (reportBusy) return;
  const date = todayContext().date;
  reportBusy = true;
  renderAIView();
  let result;
  try {
    result = await evaluateDailyReport();
  } catch (error) {
    result = {
      report: getLocalDailyReport(), source: "local", model: "",
      error: String(error?.message || "复盘失败")
    };
  }
  saveAIReport(date, { ...result.report, source: result.source || "local", model: result.model || "", error: result.error || "" });
  reportBusy = false;
  if (routeInfo().name === "ai") renderAIView();
}

async function clearAIChat() {
  const ok = await confirmSheet({
    title: "清空 AI 对话？",
    body: "只清空聊天记录；今日复盘、作文反馈和打卡数据都不会动。",
    confirmText: "清空对话", cancelText: "留着"
  });
  if (!ok) return;
  clearAIHistory();
  renderAIView();
}

// ---------- me ----------

function abilityCardHTML(ability) {
  const rows = ["listening", "reading", "writing", "speaking"].map((skill) => {
    const meta = SKILL_META[skill];
    const current = ability.bands[skill];
    const target = TARGET_COMBO[skill];
    return `
      <div class="ability-row" style="--row-color:${meta.color}">
        <span class="label">${esc(meta.label)}</span>
        <div class="track" aria-label="${esc(meta.label)} ${band(current)}，目标 ${target}"><i style="width:${Math.min(100, (current / 9) * 100)}%"></i><b style="left:${Math.min(100, (target / 9) * 100)}%"></b></div>
        <span class="value">${band(current)}<small> / ${target.toFixed(1)}</small></span>
      </div>`;
  }).join("");
  const sourceText = Object.entries(ability.sources).map(([k, v]) => `${skillLabel(k)}：${v}`).join("；");
  return `
    <div class="card ability-card">
      <div class="ability-head">
        <div>
          <div class="kicker">CURRENT ESTIMATE</div>
          <h2 style="margin-top:3px">离训练线 8.0 还有多远</h2>
          <p class="sub" style="margin-top:4px">四科合计 ${ability.sum.toFixed(1)} / ${TARGET_SUM.toFixed(1)}${ability.gapSum > 0 ? ` · 还差 ${ability.gapSum.toFixed(1)}` : " · 已达到合计目标"}。</p>
        </div>
        <div class="ability-overall"><strong>${band(ability.overall)}</strong><span>训练 8.0</span></div>
      </div>
      <div class="ability-rows">${rows}</div>
      <div class="target-combo">
        ${["listening", "reading", "writing", "speaking"].map((skill) => `<div><span>${esc(SKILL_META[skill].label)}</span><strong>${TARGET_COMBO[skill].toFixed(1)}</strong><em>${TARGET_RAW[skill] || "稳定输出"}</em></div>`).join("")}
      </div>
      <p class="ability-note">来源：${esc(sourceText)}。${ability.diagnosticsDone ? "" : `摸底进度 ${ability.diagnosticsProgress.done}/${ability.diagnosticsProgress.total}，先完成 Day 1–2。`} 这是练习估算，不是官方成绩；最该先补：${esc(weakSkillNames(ability))}。</p>
    </div>`;
}

function themeBackground(themeId) {
  if (themeId === "starry") return "linear-gradient(135deg,#c8ccff,#8d9cf0)";
  if (themeId === "moon") return "linear-gradient(135deg,#b1e8f7,#5aa8d2)";
  return "linear-gradient(135deg,#a8dcff,#5faaf2)";
}

function renderMe() {
  const state = getState();
  const ctx = todayContext();
  const ability = getAbility();
  const stats = getStats();
  const badges = getBadgeList();
  const repair = canRepairYesterday();
  const dayLabel = ctx.mode === "active" ? ctx.dayNo : ctx.mode === "after" ? "90+" : "未开始";

  const shopCards = SHOP_ITEMS.map((item) => {
    let label = "兑换";
    let disabled = false;
    let owned = false;
    if (item.id === "repair-card") {
      if (state.inventory.repairCards >= 3) { label = "库存已满"; disabled = true; }
      else if (state.coins < item.cost) { label = "金币不足"; disabled = true; }
      else label = "兑换";
    } else {
      owned = state.themes.includes(item.themeId);
      if (owned) { label = "已拥有"; disabled = true; }
      else if (state.coins < item.cost) { label = "金币不足"; disabled = true; }
    }
    return `
      <div class="shop-item">
        <div class="s-top">
          <div class="s-ico">${icon(item.icon)}</div>
          <span class="price">${icon("coin")}${item.cost}</span>
        </div>
        <h3>${esc(item.name)}</h3>
        <p>${esc(item.desc)}</p>
        <button class="btn btn-soft btn-xs" type="button" data-buy="${item.id}" ${disabled ? "disabled" : ""}>${label}</button>
      </div>`;
  }).join("");

  const themeRows = THEMES.map((theme) => {
    const owned = state.themes.includes(theme.id);
    const current = state.settings.theme === theme.id;
    return `
      <div class="theme-row">
        <span class="theme-dot" style="background:${themeBackground(theme.id)}"></span>
        <span class="grow">${esc(theme.name)}</span>
        ${owned
          ? current
            ? `<span class="source-tag local">使用中</span>`
            : `<button class="btn btn-soft btn-xs" type="button" data-equip="${theme.id}">使用</button>`
          : `<span class="tiny">未解锁</span>`}
      </div>`;
  }).join("");

  view.innerHTML = `
    <div class="row between" style="padding-top:14px;align-items:flex-start">
      <div><div class="kicker">MY SPACE</div><h1 style="margin-top:3px">我的</h1></div>
      <div class="top-actions">
        <a class="icon-btn" href="#/resources" aria-label="学习资料">${icon("book")}</a>
        <a class="icon-btn" href="#/settings" aria-label="设置">${icon("gear")}</a>
      </div>
    </div>
    <div class="card" style="margin-top:14px">
      <div class="profile-hero">
        <div class="avatar"><img src="./assets/butterfly.svg" alt="" /></div>
        <div class="grow">
          <div class="kicker">90-DAY IMMORTAL</div>
          <h2>备考中的你</h2>
          <p class="sub">Day ${esc(String(dayLabel))} / 90 · 训练 8.0 / 实考 7.5</p>
        </div>
      </div>
      <div class="profile-stats">
        <div class="profile-stat"><strong>${stats.streak}</strong><span>连续打卡 · 天</span></div>
        <div class="profile-stat"><strong>${stats.minutes}</strong><span>累计 · 分钟</span></div>
        <div class="profile-stat"><strong>${state.coins}</strong><span>金币</span></div>
      </div>
      <div class="tiny" style="margin-top:11px">考试日：${esc(formatDateLong(state.setup.examDate))} · 最高连续 ${stats.best} 天</div>
    </div>

    <details class="fold ability-fold">
      <summary>
        <span class="fold-ico">${icon("chart")}</span>
        <span class="fold-main"><span class="fold-title">当前估分 ${band(ability.overall)} → 8.0</span><span class="fold-desc">听 ${band(ability.bands.listening)} · 读 ${band(ability.bands.reading)} · 写 ${band(ability.bands.writing)} · 说 ${band(ability.bands.speaking)}</span></span>
        ${icon("right", "chev fold-chev")}
      </summary>
      <div class="fold-body">${abilityCardHTML(ability)}</div>
    </details>

    <details class="fold">
      <summary>
        <span class="fold-ico">${icon("gift")}</span>
        <span class="fold-main"><span class="fold-title">徽章</span><span class="fold-desc">已解锁 ${badges.filter((b) => b.unlocked).length} / ${badges.length}</span></span>
        ${icon("right", "chev fold-chev")}
      </summary>
      <div class="fold-body">
        <div class="badge-grid">
          ${badges.map((badge) => `<div class="badge ${badge.unlocked ? "" : "locked"}" title="${esc(badge.desc)}"><div class="b-ico">${icon(badge.icon)}</div><div class="b-name">${esc(badge.name)}</div></div>`).join("")}
        </div>
      </div>
    </details>

    <details class="fold">
      <summary>
        <span class="fold-ico">${icon("coin")}</span>
        <span class="fold-main"><span class="fold-title">金币小铺与皮肤</span><span class="fold-desc">${state.coins} 金币 · 兑换补签卡 / 主题</span></span>
        ${icon("right", "chev fold-chev")}
      </summary>
      <div class="fold-body">
        ${repair.ok ? `
          <div class="card coral" style="margin-bottom:10px">
            <div class="between">
              <div><div class="kicker">STREAK REPAIR</div><h3 style="margin-top:2px">昨天漏打卡了？</h3><p class="sub" style="margin-top:3px">用 1 张补签卡，把连续天数接回来。库存 ${state.inventory.repairCards} 张。</p></div>
              <button class="btn btn-coral btn-sm" type="button" data-repair>补签</button>
            </div>
          </div>` : ""}
        <div class="shop-grid">${shopCards}</div>
        <div class="card" style="margin-top:12px">
          <div class="section-label">${icon("drop")} 皮肤</div>
          ${themeRows}
        </div>
      </div>
    </details>
    <div class="sec-head"><h2>更多</h2></div>
    <div class="menu">
      <a class="menu-item" href="#/resources">
        <span class="m-ico">${icon("book")}</span>
        <span class="m-main"><span class="m-title">学习资料与真题</span><span class="m-desc">剑桥 21 / 20、官方免费练习、方法课</span></span>
        ${icon("right", "chev")}
      </a>
      <a class="menu-item" href="#/exam">
        <span class="m-ico">${icon("clipboard")}</span>
        <span class="m-main"><span class="m-title">机考流程与完整答卷</span><span class="m-desc">8 步流程、听力/阅读/写作输入答卷</span></span>
        ${icon("right", "chev")}
      </a>
      <a class="menu-item" href="#/settings">
        <span class="m-ico">${icon("gear")}</span>
        <span class="m-main"><span class="m-title">设置</span><span class="m-desc">考试日、AI 老师、数据备份</span></span>
        ${icon("right", "chev")}
      </a>
    </div>
    <p class="foot-note">数据只保存在当前浏览器的本机存储里。换设备前请先在设置里导出备份。</p>
  `;

  view.querySelectorAll("[data-buy]").forEach((button) => {
    button.addEventListener("click", () => {
      const res = buyShopItem(button.dataset.buy);
      if (!res.ok) { toast(res.error); return; }
      applyTheme();
      if (state.settings.sound) playChime("success");
      toast("兑换成功。");
      renderMe();
    });
  });
  view.querySelectorAll("[data-equip]").forEach((button) => {
    button.addEventListener("click", () => {
      equipTheme(button.dataset.equip);
      applyTheme();
      renderMe();
    });
  });
  view.querySelector("[data-repair]")?.addEventListener("click", () => {
    const res = useRepairCard();
    if (!res.ok) { toast(res.error); return; }
    toast(`补签成功，连续 ${res.streak} 天。`);
    renderMe();
  });
}


// ---------- settings ----------

function bandOptions(current) {
  const out = [];
  for (let b = 4; b <= 9; b += 0.5) out.push(`<option value="${b}" ${Number(current) === b ? "selected" : ""}>${b.toFixed(1)}</option>`);
  return out.join("");
}
function baselineField(skill, label, value) {
  return `<div class="form-field"><label for="base-${skill}">${label}</label><select id="base-${skill}">${bandOptions(value)}</select></div>`;
}

function renderSettings() {
  const state = getState();
  const ai = state.settings.ai;
  const status = getAIStatus();
  const realtime = state.settings.realtime || {};
  const realtimeReady = Boolean(realtime.enabled && realtime.apiKey && realtime.workspaceId);
  const bookingInfo = DATA.booking?.[0];
  const statusLine = status.verified ? `已验证 · ${esc(status.verifiedModel || status.model)}` : status.ready ? "Key 已保存，但还没测试；点下面「保存并测试」" : `未连接 · ${esc(status.reason || "还没有 AI 代理或 Key")}`;
  const proxyText = status.proxy === "local" ? "本机 /api" : status.proxy === "custom" ? "自定义代理" : "未配置";
  view.innerHTML = `
    ${focusTopbar("SETTINGS", "设置", diagnosticsIncomplete() ? "#/placement" : "#/me", diagnosticsIncomplete() ? "返回定位测" : "返回我的")}
    <div class="task-body">
      <div class="task-heading">
        <div class="kicker">YOUR SETTINGS</div>
        <h1>把节奏调成你的</h1>
        <p class="sub">所有数据只保存在当前浏览器。换设备前先导出备份。</p>
      </div>
      <div class="stack">
        <section class="card settings-form">
          <h3>学习节奏</h3>
          <p class="desc">训练按 8.0 标准，实考目标 ${EXAM_GOAL_OVERALL.toFixed(1)}。开始日会重排 90 天的日期；已完成的任务不会因此重置。</p>
          <div class="form-grid" style="margin-top:11px">
            <div class="form-field"><label for="set-start">开始日期</label><input id="set-start" type="date" value="${esc(state.setup.startDate)}" /></div>
            <div class="form-field"><label for="set-exam">考试日期</label><input id="set-exam" type="date" value="${esc(state.setup.examDate)}" /></div>
            <div class="form-field"><label for="set-exam-city">考试城市</label><input id="set-exam-city" type="text" value="${esc(state.setup.examCity || "")}" placeholder="成都" autocomplete="off" /></div>
            <div class="form-field"><label for="set-reg-deadline">报名截止日</label><input id="set-reg-deadline" type="date" value="${esc(state.setup.registrationDeadline || "")}" /></div>
          </div>
          <p class="hint">当前目标是 <b>IDP</b> 的 2027-04-03（周六）成都武侯 A 类场，具体时段以系统为准；90 天计划到 3/30，3/31–4/2 留作缓冲；按官方规则最晚约 <b>3/29 24:00</b> 报名（以系统为准）。实考目标 7.5，训练按 8.0。你还没报名，可以按自己的节奏稍后再报；使用顺延时考试目标日会跟着调整。改考试日时请同步改报名截止日。 <a href="${esc(bookingInfo?.idpDatesUrl || "https://www.idpielts.cn/")}" target="_blank" rel="noopener" style="color:var(--blue-deep);font-weight:800">打开 IDP 成都 A 类考位</a></p>
          <div class="form-field">
            <label for="set-goal">每日核心时长</label>
            <select id="set-goal">${[30, 45, 60, 75, 90, 120].map((n) => `<option value="${n}" ${Number(state.setup.goalMinutes) === n ? "selected" : ""}>${n} 分钟</option>`).join("")}</select>
          </div>
          <div class="form-field">
            <label for="set-word-bank">单词范围</label>
            <select id="set-word-bank">
              <option value="full" ${state.setup.wordBank !== "core" ? "selected" : ""}>全量 5,125 词（每天 57 个新词 + 1 个写作短语）</option>
              <option value="core" ${state.setup.wordBank === "core" ? "selected" : ""}>核心 240 词（每天 4 个新词 + 1 个写作短语）</option>
            </select>
            <div class="hint">全量词库 = ECDICT 雅思标签 5,040 词 + 85 个核心补词；带音标、英文释义和中文释义。全量模式会明显更长，可在任务里随时切回核心。</div>
          </div>
          <div class="section-label" style="margin-top:14px">${icon("target")} 起点估分（可改）</div>
          <p class="desc">兜底起点（仅用于导入或尚未完成定位的数据；正常流程会先做 4 项定位测，完成后以实际摸底/模考/评分记录为准）。按你的最新摸底预填：听 6.0 / 读 7.0 / 写 5.5 / 说 6.5。</p>
          <div class="form-grid" style="margin-top:9px">
            ${baselineField("listening", "听力", state.setup.baseline.listening)}
            ${baselineField("reading", "阅读", state.setup.baseline.reading)}
            ${baselineField("writing", "写作", state.setup.baseline.writing)}
            ${baselineField("speaking", "口语", state.setup.baseline.speaking)}
          </div>
          <div class="form-field">
            <label for="set-background">你的背景（AI 老师会读）</label>
            <textarea id="set-background">${esc(state.setup.background || "")}</textarea>
          </div>
          <button class="btn btn-primary btn-block" type="button" data-save-setup style="margin-top:12px">${icon("check")} 保存学习设置</button>
        </section>

        <details class="fold ai-settings" ${status.verified ? "" : "open"}>
          <summary>
            <span class="fold-ico">${icon("ai")}</span>
            <span class="fold-main"><span class="fold-title">AI 老师 · Claude via CCSub</span><span class="fold-desc">${status.verified ? "已验证" : status.ready ? "Key 已保存，未验证" : "本地兜底"}</span></span>
            ${icon("right", "chev fold-chev")}
          </summary>
          <div class="fold-body">
          <p class="desc">小蝶老师用 Claude 看你的写作、口语转写和每日记录。没有 Key 也能用，所有评分会标注“本地估算 · 非官方”。</p>
          <div class="status-line ${status.verified ? "online" : "offline"}" style="margin-top:10px">${icon(status.verified ? "check" : "info")} ${statusLine}</div>
          <label class="checkbox-row"><input type="checkbox" id="ai-enabled" ${ai.enabled ? "checked" : ""} /> <span>启用 AI 老师</span></label>
          <div class="form-field">
            <label for="ai-model">模型 ID</label>
            <input id="ai-model" list="ai-models" value="${esc(ai.model)}" placeholder="claude-sonnet-5-5" autocomplete="off" />
            <datalist id="ai-models">
              <option value="claude-sonnet-5-5"></option>
              <option value="claude-opus-5-5"></option>
              <option value="claude-haiku-5-5"></option>
              <option value="claude-sonnet-5"></option>
              <option value="claude-opus-5"></option>
              <option value="claude-haiku-4-5"></option>
            </datalist>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label for="ai-format">接口格式</label>
              <select id="ai-format">
                <option value="anthropic" ${ai.format === "anthropic" ? "selected" : ""}>Anthropic（CCSub 默认）</option>
                <option value="openai" ${ai.format === "openai" ? "selected" : ""}>OpenAI 兼容</option>
              </select>
            </div>
            <div class="form-field">
              <label for="ai-proxy">AI 代理地址</label>
              <input id="ai-proxy" type="url" value="${esc(ai.proxyUrl || "")}" placeholder="https://ielts-butterfly-ai.pages.dev" autocomplete="off" />
            </div>
          </div>
          <div class="form-field">
            <label for="ai-key">CCSub API Key（可选，只保存在本机）</label>
            <input id="ai-key" type="password" placeholder="${status.hasStoredKey ? "本机已保存，留空则不修改" : "sk-..."}" autocomplete="off" spellcheck="false" />
            <div class="hint">${status.hasKey ? `当前 Key 来源：${status.hasStoredKey ? "本机" : "代理环境变量"}。` : "Key 可以填在这里，也可以放在 server.py 的环境变量里。公网版请填 Pages 或自定义代理的根地址（不要加 /api/ai），Key 放在这里，只保存在当前浏览器。"} 导出备份时会自动去掉 Key。</div>
          </div>
          <p class="desc" style="margin-top:9px">本机部署：在项目里创建 <b>.env</b>，再由 <b>server.py</b> 代理；公网静态页需要单独的 AI 代理（见 README）。当前代理：${esc(proxyText)}；CCSub 上游地址：<b>${esc(ai.baseUrl || "https://www.ccsub.net")}</b>。</p>
          <div class="code-line">AI_API_KEY=sk-...<br>AI_BASE_URL=https://www.ccsub.net<br>AI_MODEL=claude-sonnet-5-5<br>AI_FORMAT=anthropic</div>
          <div class="ai-btn-row">
            <button class="btn btn-primary btn-sm" type="button" data-save-ai>${icon("check")} 保存 AI 设置</button>
            <button class="btn btn-secondary btn-sm" type="button" data-test-ai>${icon("refresh")} 保存并测试</button>
          </div>
          ${status.hasStoredKey ? `<button class="text-link" type="button" data-clear-key style="margin-top:10px">清除本机 Key</button>` : ""}
          <p class="desc" style="margin-top:9px">AI 只看文字，不会收到你的录音。口语发音无法从转写准确判断；正式评分以考官为准。</p>
          </div>
        </details>

        <details class="fold" ${realtimeReady ? "" : "open"}>
          <summary>
            <span class="fold-ico">${icon("mic")}</span>
            <span class="fold-main"><span class="fold-title">实时口语 · 通义 Qwen-Omni</span><span class="fold-desc">${realtimeReady ? "已配置" : "需要 API Key + 工作空间 ID"}</span></span>
            ${icon("right", "chev fold-chev")}
          </summary>
          <div class="fold-body">
            <p class="desc">直接和小蝶老师语音对话。需要阿里云百炼（Model Studio）的 API Key 与工作空间 ID；Key 只保存在本机，SDP 通过 AI 代理转发。对话不会强制显示转写。</p>
            <div class="form-field">
              <label for="rt-workspace">工作空间 ID</label>
              <input id="rt-workspace" type="text" value="${esc(realtime.workspaceId || "")}" placeholder="在百炼控制台的工作空间里查看" autocomplete="off" />
            </div>
            <div class="form-grid">
              <div class="form-field">
                <label for="rt-region">地域</label>
                <select id="rt-region">
                  <option value="cn-beijing" ${realtime.region === "cn-beijing" ? "selected" : ""}>北京（cn-beijing）</option>
                  <option value="ap-southeast-1" ${realtime.region === "ap-southeast-1" ? "selected" : ""}>新加坡（ap-southeast-1）</option>
                </select>
              </div>
              <div class="form-field">
                <label for="rt-model">实时模型</label>
                <input id="rt-model" type="text" value="${esc(realtime.model || "qwen3.8-omni-flash-realtime")}" placeholder="qwen3.8-omni-flash-realtime" autocomplete="off" />
              </div>
            </div>
            <div class="form-field">
              <label for="rt-key">DashScope API Key（只保存在本机）</label>
              <input id="rt-key" type="password" placeholder="${realtime.apiKey ? "本机已保存，留空则不修改" : "sk-..."}" autocomplete="off" spellcheck="false" />
              <div class="hint">Key 和地域要匹配：北京 Key 配北京，新加坡 Key 配新加坡。导出备份时会自动去掉 Key。</div>
            </div>
            <div class="ai-btn-row">
              <button class="btn btn-primary btn-sm" type="button" data-save-realtime>${icon("check")} 保存实时语音设置</button>
              <a class="btn btn-secondary btn-sm" href="#/voice">${icon("mic")} 去口语对练</a>
            </div>
            ${realtime.apiKey ? `<button class="text-link" type="button" data-clear-realtime-key style="margin-top:10px">清除本机实时语音 Key</button>` : ""}
            <p class="desc" style="margin-top:9px">需要麦克风权限；语音通过浏览器 WebRTC 直连通义，实时语音是端到端音频，不经过文字转写再生成。当前 AI 代理：${esc(ai.proxyUrl || DEFAULT_AI_PROXY)}。<a href="https://bailian.console.aliyun.com/" target="_blank" rel="noopener" style="color:var(--blue-deep);font-weight:800">打开阿里云百炼控制台</a></p>
          </div>
        </details>

        <section class="card">
          <h3>体验</h3>
          <label class="checkbox-row"><input type="checkbox" id="sound-toggle" ${state.settings.sound ? "checked" : ""} /> <span>完成任务时播放轻提示音</span></label>
        </section>

        <details class="fold">
          <summary>
            <span class="fold-ico">${icon("download")}</span>
            <span class="fold-main"><span class="fold-title">数据与备份</span><span class="fold-desc">本机记录 · 导出 / 导入 / 清空</span></span>
            ${icon("right", "chev fold-chev")}
          </summary>
          <div class="fold-body">
          <p class="desc">所有学习记录默认只在本机浏览器。导出 JSON 可以换设备恢复；导出时会去掉 API Key。</p>
          <div class="data-actions" style="margin-top:11px">
            <button class="btn btn-secondary btn-sm" type="button" data-export>${icon("download")} 导出备份</button>
            <label class="btn btn-secondary btn-sm" for="import-file">${icon("upload")} 导入备份</label>
            <input id="import-file" type="file" accept="application/json,.json" hidden />
          </div>
          <div class="data-actions" style="margin-top:8px">
            ${state.aiHistory.length ? `<button class="btn btn-ghost btn-sm" type="button" data-clear-chat-settings>${icon("trash")} 清空 AI 对话</button>` : ""}
            <button class="btn btn-ghost btn-sm" type="button" data-reset>${icon("trash")} 清空全部数据</button>
          </div>
          <div class="warning-note" style="margin-top:11px">清空全部数据会删除任务、金币、连续打卡和 AI 记录，且无法撤销。</div>
          </div>
        </details>

        <details class="fold">
          <summary>
            <span class="fold-ico">${icon("info")}</span>
            <span class="fold-main"><span class="fold-title">关于</span><span class="fold-desc">雅思神仙 · 90 天计划</span></span>
            ${icon("right", "chev fold-chev")}
          </summary>
          <div class="fold-body">
          <p class="desc">雅思神仙 · 自用的 90 天雅思备考 PWA。App 内练习为原创仿真题，真题请购买剑桥雅思 21/20 并使用纸质书。AI 评分是练习参考，不是官方成绩。</p>
          <div class="data-actions" style="margin-top:10px">
            <a class="btn btn-soft btn-sm" href="#/resources">${icon("book")} 资料与真题</a>
            <a class="btn btn-secondary btn-sm" href="#/ai">${icon("ai")} AI 老师</a>
          </div>
          </div>
        </details>
      </div>
    </div>`;

  const field = (id) => view.querySelector(`#${id}`);
  view.querySelector("[data-save-setup]")?.addEventListener("click", () => {
    const startDate = field("set-start")?.value;
    const examDate = field("set-exam")?.value;
    const registrationDeadline = field("set-reg-deadline")?.value;
    if (!startDate || !examDate || !registrationDeadline) { toast("请把开始日、考试日和报名截止日都填上。"); return; }
    const patch = {
      startDate, examDate, registrationDeadline,
      examCity: field("set-exam-city")?.value?.trim() || "成都",
      goalMinutes: Number(field("set-goal")?.value) || 60,
      wordBank: field("set-word-bank")?.value === "core" ? "core" : "full",
      background: field("set-background")?.value?.trim() || state.setup.background,
      baseline: { listening: Number(field("base-listening")?.value), reading: Number(field("base-reading")?.value), writing: Number(field("base-writing")?.value), speaking: Number(field("base-speaking")?.value) }
    };
    const res = updateSetup(patch);
    if (!res.ok) { toast(res.error); return; }
    toast("学习设置已保存。");
  });

  const saveAI = async (test) => {
    const current = getState().settings.ai;
    const key = field("ai-key")?.value?.trim() || "";
    const model = field("ai-model")?.value?.trim() || current.model;
    setAISettings({
      enabled: Boolean(field("ai-enabled")?.checked),
      model,
      format: field("ai-format")?.value === "openai" ? "openai" : "anthropic",
      proxyUrl: field("ai-proxy")?.value?.trim() || "",
      apiKey: key || current.apiKey
    });
    await refreshAIStatus(true);
    if (!test) {
      toast("AI 设置已保存。");
      renderRoute({ keepScroll: true });
      return;
    }
    const st = getAIStatus();
    if (!st.ready) {
      toast(st.reason || "AI 还没接通。");
      renderRoute({ keepScroll: true });
      return;
    }
    try {
      toast("正在测试连接…", 1800);
      const res = await testAIConnection();
      toast(`连接成功 · ${res.model || st.model || "OK"}`, 3000);
    } catch (error) {
      toast(`连接失败：${String(error?.message || "未知错误").slice(0, 140)}`, 4200);
    }
    renderRoute({ keepScroll: true });
  };
  view.querySelector("[data-save-ai]")?.addEventListener("click", () => saveAI(false));
  view.querySelector("[data-test-ai]")?.addEventListener("click", () => saveAI(true));
  view.querySelector("[data-clear-key]")?.addEventListener("click", async () => {
    setAISettings({ apiKey: "" });
    await refreshAIStatus(true);
    toast("本机 Key 已清除。");
    renderRoute({ keepScroll: true });
  });
  view.querySelector("[data-save-realtime]")?.addEventListener("click", () => {
    const current = getState().settings.realtime || {};
    const key = field("rt-key")?.value?.trim() || current.apiKey || "";
    const workspaceId = field("rt-workspace")?.value?.trim() || "";
    setRealtimeSettings({
      enabled: true,
      apiKey: key,
      workspaceId,
      region: field("rt-region")?.value === "ap-southeast-1" ? "ap-southeast-1" : "cn-beijing",
      model: field("rt-model")?.value?.trim() || "qwen3.8-omni-flash-realtime",
      voice: current.voice || "Tina"
    });
    toast(key && workspaceId ? "实时语音设置已保存。" : "已保存；还需要 API Key 和工作空间 ID。");
    renderRoute({ keepScroll: true });
  });
  view.querySelector("[data-clear-realtime-key]")?.addEventListener("click", () => {
    setRealtimeSettings({ apiKey: "" });
    toast("本机实时语音 Key 已清除。");
    renderRoute({ keepScroll: true });
  });
  view.querySelector("#sound-toggle")?.addEventListener("change", (event) => {
    setBooleanSetting("sound", event.target.checked);
    if (event.target.checked) playChime("success");
  });
  view.querySelector("[data-export]")?.addEventListener("click", () => {
    const payload = exportPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ielts-butterfly-${todayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("已生成备份文件。");
  });
  view.querySelector("#import-file")?.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    let text;
    try { text = await file.text(); } catch { toast("读取文件失败。"); return; }
    const ok = await confirmSheet({
      title: "导入备份？",
      body: "会覆盖当前浏览器里的全部学习数据。请确认这是最新的备份文件。",
      confirmText: "覆盖并导入", cancelText: "先不导入", danger: true
    });
    if (!ok) return;
    try {
      importPayload(text);
      applyTheme();
      toast("备份已导入。");
      location.hash = "#/home";
    } catch (error) {
      toast(`导入失败：${String(error?.message || "文件格式不对")}`);
    }
  });
  view.querySelector("[data-clear-chat-settings]")?.addEventListener("click", async () => {
    const ok = await confirmSheet({ title: "清空 AI 对话？", body: "只清空聊天记录；复盘和任务记录不会被删除。", confirmText: "清空", cancelText: "留着" });
    if (!ok) return;
    clearAIHistory();
    toast("AI 对话已清空。");
    renderRoute({ keepScroll: true });
  });
  view.querySelector("[data-reset]")?.addEventListener("click", async () => {
    const ok = await confirmSheet({
      title: "清空全部数据？",
      body: "任务、金币、连续打卡、AI 对话和设置都会删除，无法恢复。",
      confirmText: "全部清空", cancelText: "再想想", danger: true
    });
    if (!ok) return;
    resetState();
    applyTheme();
    toast("已清空。先做 4 项定位测，再重新开始 90 天计划。");
    location.hash = "#/placement";
  });
}

// ---------- exam flow & practice answer sheet ----------

function examSourceLinks(ids = []) {
  return ids.map((id) => EXAM_SOURCES[id]).filter(Boolean)
    .map((source) => `<a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.label)} ${icon("external")}</a>`)
    .join("");
}

function examTargetHTML() {
  const state = getState();
  const booking = DATA.booking?.[0];
  const isDefault = state.setup.examDate === "2027-04-03" && state.setup.examCity === "成都";
  const bookingTask = TASKS.find((task) => task.type === "booking");
  const bookingDone = bookingTask ? isTaskDone(bookingTask.id) : false;
  const daysLeft = diffDays(todayISO(), state.setup.examDate);
  const venue = isDefault ? "IDP 成都武侯区考点" : `${state.setup.examCity || "成都"} · 考点以确认邮件为准`;
  const address = isDefault ? booking?.idpAddress : "";
  const time = isDefault ? " · 时段以准考证为准" : "";
  const checkin = "IDP 中国流程：通常开考前 1 小时开始签到，开考前 20 分钟未到视为迟到；具体以准考证为准";
  const bookingLine = bookingTask
    ? (bookingDone
      ? "App 里的报名任务已勾选；实际报名和场次以 IDP 确认邮件为准。"
      : "App 里的报名任务还没勾选；如果还没报名，先看考位。")
    : "";
  const bookingLink = bookingTask && !bookingDone
    ? ` <a class="text-link" href="#/task/${bookingTask.id}">去报名任务 ${icon("right")}</a>`
    : "";
  return `
    <section class="exam-target card">
      <div class="between" style="align-items:flex-start;gap:10px">
        <div class="grow">
          <div class="kicker">YOUR TARGET SESSION</div>
          <h2>${esc(formatDateLong(state.setup.examDate))}${esc(time)}</h2>
          <p class="sub" style="margin-top:3px">${esc(venue)}</p>
          ${address ? `<p class="tiny" style="margin-top:3px">${esc(address)}</p>` : ""}
          <p class="exam-checkin">${icon("clock")} ${esc(checkin)}</p>
        </div>
        <div class="exam-days">${daysLeft >= 0 ? `<strong>${daysLeft}</strong><span>天后</span>` : `<strong>已过</strong>`}</div>
      </div>
      <p class="tiny" style="margin-top:9px">口语通常安排在听读写当天，也可能在前后一周内；一切以准考证、IDP 确认邮件和考点通知为准。${bookingLine ? ` ${esc(bookingLine)}` : ""}${bookingLink}</p>
    </section>`;
}

function examFlowHTML() {
  const keys = EXAM_KEYS.map((item) => `
    <div class="exam-key">
      <span class="exam-key-ico">${icon(item.icon)}</span>
      <div><div class="kicker">${esc(item.label)}</div><strong>${esc(item.value)}</strong><small>${esc(item.note)}</small></div>
    </div>`).join("");
  const steps = EXAM_FLOW.map((step) => `
    <article class="exam-step">
      <div class="exam-step-head"><span class="exam-step-no">${esc(step.step)}</span><span class="kicker">${esc(step.kicker)}</span></div>
      <h3>${esc(step.title)}</h3>
      <ul class="exam-points">${step.bullets.map((bullet) => `<li>${esc(bullet)}</li>`).join("")}</ul>
      ${step.sources?.length ? `<div class="exam-step-src">${examSourceLinks(step.sources)}</div>` : ""}
    </article>`).join("");
  const official = OFFICIAL_ANSWERS.map((item) => `<a class="official-link" href="${esc(item.url)}" target="_blank" rel="noopener">${icon("download")}<span>${esc(item.label)}</span>${icon("external")}</a>`).join("");
  return `
    ${examTargetHTML()}
    <div class="exam-key-grid">${keys}</div>
    <div class="sec-head"><h2>从进场到查成绩</h2><span class="task-count">${EXAM_FLOW.length} 步</span></div>
    <div class="exam-flow">${steps}</div>
    <a class="btn btn-primary btn-block" href="#/exam/listening" style="margin-top:14px">打开机考答卷 ${icon("arrow")}</a>
    <section class="card exam-official">
      <div class="between" style="align-items:flex-start;gap:8px">
        <div><div class="kicker">OFFICIAL PRACTICE</div><h3>官方机考样卷与答案</h3></div>
        <span class="r-tag">核对用</span>
      </div>
      <p class="sub" style="margin-top:4px">官方 Familiarisation Test 的界面最接近真实机考，但它不计时；用它熟悉操作，再用剑桥真题按真实时间练。</p>
      <div class="official-list">${official}</div>
      <div class="task-actions" style="margin-top:10px">
        <a class="btn btn-soft btn-sm" href="${esc(EXAM_SOURCES.bcFamiliar.url)}" target="_blank" rel="noopener">${icon("clipboard")} BC 机考 Familiarisation ${icon("external")}</a>
        <a class="btn btn-secondary btn-sm" href="${esc(EXAM_SOURCES.idpFamiliar.url)}" target="_blank" rel="noopener">${icon("clipboard")} IDP 机考样卷 ${icon("external")}</a>
      </div>
    </section>
    <p class="foot-note">流程按 IDP 中国、British Council 与 IELTS.org 的公开说明整理；你的 IDP 成都考场以准考证、确认邮件和现场监考指示为准。官方机考没有纸笔答题卡。</p>`;
}

function examSheetHTML(section, sheet) {
  const isWriting = section === "writing";
  const label = isWriting ? "写作答卷" : `${section === "listening" ? "听力" : "阅读"}答卷`;
  let sheetBody;
  if (isWriting) {
    const task1 = sheet.writing.task1 || "";
    const task2 = sheet.writing.task2 || "";
    sheetBody = `
      <div class="writing-sheet">
        <div class="writing-block">
          <div class="between"><h3>Task 1</h3><span class="word-count" data-writing-count="task1">${wordCount(task1)} / 150 词</span></div>
          <p class="tiny">建议 20 分钟 · 至少 150 词 · 用自己的话改写题目中的数据/信息</p>
          <textarea class="answer-textarea" data-writing-key="task1" rows="9" placeholder="在这里输入 Task 1 的答案…" spellcheck="false">${esc(task1)}</textarea>
        </div>
        <div class="writing-block">
          <div class="between"><h3>Task 2</h3><span class="word-count" data-writing-count="task2">${wordCount(task2)} / 250 词</span></div>
          <p class="tiny">建议 40 分钟 · 至少 250 词 · 先明确立场，再展开论点</p>
          <textarea class="answer-textarea" data-writing-key="task2" rows="11" placeholder="在这里输入 Task 2 的答案…" spellcheck="false">${esc(task2)}</textarea>
        </div>
      </div>`;
  } else {
    const groups = ANSWER_GROUPS[section] || [];
    const count = sheet[section].filter((value) => String(value).trim()).length;
    sheetBody = `
      <div class="answer-sheet-head">
        <div><div class="kicker">PRACTICE ANSWER SHEET</div><h2>${esc(label)}</h2></div>
        <span class="answer-count" data-sheet-answered>${count} / 40</span>
      </div>
      ${groups.map((group) => `
        <div class="answer-part">
          <div class="between answer-part-head"><h3>${esc(group.label)}</h3><span class="task-count">${group.to - group.from + 1} 题</span></div>
          <div class="answer-grid">
            ${Array.from({ length: group.to - group.from + 1 }, (_, index) => {
              const number = group.from + index;
              return `<label class="answer-field"><span>${number}</span><input type="text" value="${esc(sheet[section][number - 1] || "")}" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120" aria-label="${esc(section)} question ${number}" data-answer-section="${section}" data-answer-number="${number}" /></label>`;
            }).join("")}
          </div>
        </div>`).join("")}`;
  }
  return `
    <div class="info-note" style="margin-bottom:10px">${icon("info")} 机考没有纸笔答题卡；这是按官方题号做的练习答卷，自动保存在本机，不参与打卡和 AI 评分。配合剑桥真题使用。口语没有答题卡，流程在上方的「全流程」里。</div>
    <section id="exam-print-area" class="exam-print-area">
      <div class="print-only exam-print-head"><h1>IELTS 机考练习答卷</h1><p>${esc(formatDateLong(todayISO()))} · 自用练习</p></div>
      <div class="exam-sheet">${sheetBody}</div>
    </section>
    <div class="exam-actions">
      <button class="btn btn-ghost btn-sm" type="button" data-clear-sheet>${icon("trash")} 清空这一栏</button>
      <button class="btn btn-soft btn-sm" type="button" data-print-sheet>${icon("download")} 打印 / 存 PDF</button>
    </div>`;
}

function renderExam() {
  const activeParam = routeInfo().param;
  const active = ["listening", "reading", "writing"].includes(activeParam) ? activeParam : "flow";
  const sheet = getAnswerSheet();
  const tabs = [
    { id: "flow", href: "#/exam", label: "全流程" },
    { id: "listening", href: "#/exam/listening", label: "听力" },
    { id: "reading", href: "#/exam/reading", label: "阅读" },
    { id: "writing", href: "#/exam/writing", label: "写作" }
  ].map((tab) => `<a class="exam-tab ${active === tab.id ? "active" : ""}" href="${tab.href}">${tab.label}</a>`).join("");
  view.innerHTML = `
    ${focusTopbar("IELTS ON COMPUTER", "机考流程与答卷", "#/resources", "返回资料")}
    <div class="task-body">
      <div class="task-heading">
        <div class="kicker">IELTS ON COMPUTER</div>
        <h1>机考全流程 &amp; 完整答卷</h1>
        <p class="sub">从进考场到查成绩，再加一份按官方题号排好的练习答卷。你的场次在电脑上作答：听力没有 10 分钟转写，阅读和写作也直接在屏幕完成。</p>
      </div>
      <div class="exam-tabs">${tabs}</div>
      ${active === "flow" ? examFlowHTML() : examSheetHTML(active, sheet)}
    </div>`;
  if (active !== "flow") {
    view.querySelectorAll("[data-answer-section]").forEach((input) => {
      input.addEventListener("input", () => {
        const section = input.dataset.answerSection;
        setAnswerSheetAnswer(section, Number(input.dataset.answerNumber), input.value);
        const count = [...view.querySelectorAll(`[data-answer-section="${section}"]`)].filter((node) => node.value.trim()).length;
        const countEl = view.querySelector("[data-sheet-answered]");
        if (countEl) countEl.textContent = `${count} / 40`;
      });
    });
    view.querySelectorAll("[data-writing-key]").forEach((textarea) => {
      textarea.addEventListener("input", () => {
        const key = textarea.dataset.writingKey;
        setWritingAnswer(key, textarea.value);
        const countEl = view.querySelector(`[data-writing-count="${key}"]`);
        const target = key === "task1" ? 150 : 250;
        if (countEl) countEl.textContent = `${wordCount(textarea.value)} / ${target} 词`;
      });
    });
    view.querySelector("[data-clear-sheet]")?.addEventListener("click", async () => {
      const label = active === "listening" ? "听力" : active === "reading" ? "阅读" : "写作";
      const ok = await confirmSheet({
        title: `清空${label}答卷？`,
        body: "只会清空这一栏，其他两栏会保留。清空后无法恢复。",
        confirmText: "清空这一栏",
        danger: true
      });
      if (!ok) return;
      clearAnswerSheetSection(active);
      if (active === "writing") {
        view.querySelectorAll("[data-writing-key]").forEach((textarea) => {
          textarea.value = "";
          const key = textarea.dataset.writingKey;
          const countEl = view.querySelector(`[data-writing-count="${key}"]`);
          if (countEl) countEl.textContent = `0 / ${key === "task1" ? 150 : 250} 词`;
        });
      } else {
        view.querySelectorAll(`[data-answer-section="${active}"]`).forEach((input) => { input.value = ""; });
        const countEl = view.querySelector("[data-sheet-answered]");
        if (countEl) countEl.textContent = "0 / 40";
      }
      toast(`${label}答卷已清空。`);
    });
    view.querySelector("[data-print-sheet]")?.addEventListener("click", () => {
      document.body.classList.add("printing-sheet");
      window.print();
      window.setTimeout(() => document.body.classList.remove("printing-sheet"), 500);
    });
  }
}

// ---------- strategies playbook ----------

function renderStrategies() {
  const body = STRATEGY_GROUPS.map((group) => {
    const items = STRATEGIES.filter((item) => item.group === group.id);
    const sources = (group.sources || []).map((id) => STRATEGY_SOURCES[id]).filter(Boolean);
    return `
      <section class="strategy-group" id="strategy-${group.id}">
        <div class="sec-head"><h2>${esc(group.label)}</h2><span class="task-count">${items.length} 条</span></div>
        <p class="sub">${esc(group.intro)}</p>
        <div class="strategy-list">
          ${items.map((item, index) => `
            <article class="strategy-item">
              <span class="strategy-no">${String(index + 1).padStart(2, "0")}</span>
              <div><h3>${esc(item.title)}${item.fieldNote ? '<span class="strategy-note">小红书经验</span>' : ''}</h3><p>${esc(item.body)}</p></div>
            </article>`).join("")}
        </div>
        <p class="strategy-src"><span>参考来源：</span>${sources.map((source) => `<a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.label)} ${icon("external")}</a>`).join("")}</p>
      </section>`;
  }).join("");
  view.innerHTML = `
    ${focusTopbar("IELTS PLAYBOOK", "备考攻略", "#/home", "返回今日")}
    <div class="task-body">
      <div class="task-heading">
        <div class="kicker">IELTS TEST-TAKING PLAYBOOK</div>
        <h1>做题攻略 · ${STRATEGIES.length} 条</h1>
        <p class="sub">这是根据 British Council、IDP 和 IELTS.org 的官方考试说明与备考建议，加上从公开小红书经验帖里筛出的实战动作，整理成的可执行方法。每天首页给你一条，做完任务后的弹窗再给你一条；这里是全部。</p>
      </div>
      <div class="info-note" style="margin-bottom:8px">${icon("info")} 资料核对：2026-12-31。标「小红书经验」的 5 条来自公开帖子，已用官方规则过滤，不是官方原文；考试规则以考点通知和官方最新页面为准。</div>
      <div class="info-note" style="margin-bottom:12px">${icon("star")} <b>新补的 5 条小红书经验：</b>地图题先钉起点 · 大写/数字先圈 · 匹配题最后做 · 判断题盯范围/因果 · Part 2 用真实故事串题。</div>
      <a class="res-card strategy-entry" href="#/resources" style="display:block;text-decoration:none">
        <div class="row">
          <div class="task-icon tone-sky">${icon("book")}</div>
          <div class="grow"><div class="kicker">MORE PREP</div><h3>更多免费资料和加练工具</h3><p>机考熟悉测试、IDP/BC 备考中心、写作反馈、听力与发音工具。</p></div>
          ${icon("right")}
        </div>
      </a>
      <a class="res-card strategy-entry" href="#/exam" style="display:block;text-decoration:none">
        <div class="row">
          <div class="task-icon tone-sky">${icon("clipboard")}</div>
          <div class="grow"><div class="kicker">TEST DAY</div><h3>机考流程与完整答卷</h3><p>8 步考试流程、听力/阅读 40 题输入区和写作 Task 1/2。</p></div>
          ${icon("right")}
        </div>
      </a>
      ${body}
      <p class="foot-note">技巧用于练习时提醒自己；真正提分仍靠做完题后的错因复盘。若要在手机上做完整计划，回到「今日」按当天任务走即可。</p>
    </div>`;
}

// ---------- resources ----------

function renderResources() {
  const res = DATA.resources;
  const groups = res.groups.map((group) => `
    <div class="card">
      <h3>${esc(group.title)}</h3>
      <div style="margin-top:8px">
        ${group.items.map((item) => `
          <div class="resource-item">
            <div class="r-head"><h3>${esc(item.title)}</h3><span class="r-tag">${esc(item.tag)}</span></div>
            <p>${esc(item.detail)}</p>
            <a class="r-link" href="${esc(item.url)}" target="_blank" rel="noopener">打开资料 ${icon("external")}</a>
          </div>`).join("")}
      </div>
    </div>`).join("");
  const methods = DATA.articles.map((article) => `
    <button class="menu-item" type="button" data-open-article="${article.id}">
      <span class="m-ico">${icon("compass")}</span>
      <span class="m-main"><span class="m-title">${esc(article.title)}</span><span class="m-desc">${esc(article.kicker)} · 约 ${article.readMinutes} 分钟</span></span>
      ${icon("right", "chev")}
    </button>`).join("");
  view.innerHTML = `
    ${focusTopbar("RESOURCES", "资料与真题", "#/plan", "返回计划")}
    <div class="task-body">
      <div class="task-heading">
        <div class="kicker">BOOKS &amp; OFFICIAL PRACTICE</div>
        <h1>资料与真题</h1>
        <p class="sub">${esc(res.note)}</p>
      </div>
      <div class="info-note" style="margin-bottom:12px">${icon("info")} 资料核对时间：${esc(res.updated)}。购买链接、官方样题和评分标准都在这里；App 不复制剑桥真题原文。</div>
      <a class="res-card strategy-entry" href="#/exam" style="display:block;text-decoration:none">
        <div class="row">
          <div class="task-icon tone-sky">${icon("clipboard")}</div>
          <div class="grow"><div class="kicker">IELTS ON COMPUTER</div><h3>机考全流程 &amp; 完整答卷</h3><p>从进场到查成绩 8 步；听力/阅读 1–40 题输入区，写作 Task 1/2；附官方机考样卷和答案。</p></div>
          ${icon("right")}
        </div>
      </a>
      <a class="res-card strategy-entry" href="#/strategies" style="display:block;text-decoration:none">
        <div class="row">
          <div class="task-icon tone-violet">${icon("compass")}</div>
          <div class="grow"><div class="kicker">TEST-TAKING PLAYBOOK</div><h3>${STRATEGIES.length} 条做题攻略</h3><p>听力、阅读、写作、口语、机考现场；每条都附来源（官方或经验帖），首页每天给你一条。</p></div>
          ${icon("right")}
        </div>
      </a>
      <div class="stack">${groups}</div>
      <div class="sec-head"><h2>方法课</h2><span class="task-count">${DATA.articles.length} 张卡片</span></div>
      <div class="menu">${methods}</div>
      <p class="foot-note">计划里的真题日：剑桥 21 Test 1–4。若还没有书，可以先做 App 内的原创仿真题和官方免费练习。</p>
    </div>`;
  view.querySelectorAll("[data-open-article]").forEach((button) => {
    button.addEventListener("click", () => {
      const article = DATA.articles.find((a) => a.id === button.dataset.openArticle);
      if (!article) return;
      openSheet({
        title: article.title,
        kicker: article.kicker,
        body: `<div class="card"><div class="article-body">${articleSectionsHTML(article)}</div></div>`
      });
    });
  });
}

// ---------- router + boot ----------


// ---------- realtime voice ----------

const VOICE_INSTRUCTIONS = "You are 小蝶老师, a warm and patient IELTS speaking coach. Have a natural spoken English conversation with the learner. Use British English. Keep each reply to one to three short sentences, ask one question at a time, and wait for the learner to answer. If the learner makes a grammar or vocabulary error, briefly model a more natural version as part of your reply. Do not give long lectures or read lists. If the learner speaks Chinese, answer briefly in English and encourage them to try again in English. Start the conversation by greeting the learner and asking what they would like to practise.";

function voiceTaskPrompt(item) {
  if (!item) return "";
  const list = (questions) => (questions || []).map((q, i) => `${i + 1}. ${q}`).join("\n");
  if (item.part === 0) {
    return `This is a full IELTS Speaking test. Follow it in order:\nPart 1:\n${list(item.part1Questions)}\nPart 2:\n${item.cueCard}\n${(item.bullets || []).map((b) => `- ${b}`).join("\n")}\nPart 3:\n${list(item.part3Questions)}`;
  }
  if (item.part === 2) {
    return `Part 2 cue card: ${item.cueCard}\n${(item.bullets || []).map((b) => `- ${b}`).join("\n")}`;
  }
  return `Part ${item.part} questions:\n${list(item.questions)}`;
}

function voicePartLabel(item) {
  if (!item) return "";
  if (item.part === 0) return "Part 1/2/3 题目";
  if (item.part === 2) return "Part 2 的 cue card";
  return `Part ${item.part} 题目`;
}

function voiceInstructionsFor(item) {
  if (!item) return VOICE_INSTRUCTIONS;
  return `${VOICE_INSTRUCTIONS} The learner is practising "${item.title}". Act as the IELTS examiner. Use these prompts in order and wait for the learner's answer after each one; give only a brief, natural response or correction before moving on. Do not answer the questions for the learner. Begin immediately by greeting the learner and asking the first prompt.\n${voiceTaskPrompt(item)}`;
}

function realtimeReady(rt = getState().settings.realtime || {}) {
  return Boolean(rt.enabled && rt.apiKey && rt.workspaceId);
}

function stopVoiceSession() {
  if (voiceSession?.stop) {
    try { voiceSession.stop(); } catch { /* noop */ }
  }
  voiceSession = null;
}

function renderVoicePage(taskId = "") {
  const state = getState();
  const rt = state.settings.realtime || {};
  const ready = realtimeReady(rt);
  const task = taskId ? getTask(taskId) : null;
  const item = task?.type === "speaking" ? DATA.speaking.find((entry) => entry.id === task.ref) : null;
  const backHref = task ? `#/task/${task.id}` : "#/ai";
  const backLabel = task ? "返回口语任务" : "返回 AI 老师";
  const heroTitle = item ? "直接和小蝶老师练这道题" : "直接跟小蝶老师说英语";
  view.innerHTML = `
    ${focusTopbar("VOICE", "口语对练", backHref, backLabel)}
    <div class="task-body voice-page">
      <section class="voice-hero-card ${ready ? "" : "unconfigured"}">
        <div class="voice-orb" data-voice-orb><img src="./assets/butterfly.svg" alt="" /></div>
        <div class="kicker">DIRECT VOICE</div>
        ${item ? `<div class="voice-task-label">当前题：${esc(item.title)}</div>` : ""}
        <h1>${heroTitle}</h1>
        <p class="sub">${ready ? "直接开口，老师会用语音回你。不用打字，也不会把对话变成一段文字。" : "还差实时语音的 API Key 和工作空间 ID。填好后就能直接开口。"}</p>
        <div class="voice-status" data-voice-status aria-live="polite">${ready ? "准备好了，点开始" : "还没有配置实时语音"}</div>
        <div class="voice-controls">
          ${ready ? `<button class="btn btn-primary btn-block" type="button" data-voice-start>${icon("mic")} 开始对话</button>` : `<a class="btn btn-primary btn-block" href="#/settings">${icon("gear")} 去设置实时语音</a>`}
          <button class="btn btn-secondary btn-sm" type="button" data-voice-mute hidden>静音</button>
          <button class="btn btn-ghost btn-sm" type="button" data-voice-stop hidden>结束</button>
          ${task ? `<button class="btn btn-soft btn-sm" type="button" data-voice-complete hidden>完成任务并返回</button>` : ""}
        </div>
        <button class="btn btn-secondary btn-sm" type="button" data-voice-play hidden>${icon("volume")} 点此播放老师的声音</button>
        <audio data-voice-audio autoplay playsinline></audio>
      </section>
      <div class="voice-note">${icon("info")}<span>第一次会请求麦克风权限。${item ? `老师会按这道题的 ${voicePartLabel(item)} 先开口提问。` : "直接说英语即可；小蝶老师会按 IELTS 口语节奏接话。"}必要时用更自然的说法复述你的意思。</span></div>
      <button class="text-link voice-settings-link" type="button" data-voice-settings-link>${icon("gear")} 实时语音设置</button>
    </div>`;
  if (!ready) return;
  bindVoicePage(rt, item, task);
}

function bindVoicePage(rt, item, task) {
  stopVoiceSession();
  const state = getState();
  const proxyBase = String(state.settings.ai.proxyUrl || DEFAULT_AI_PROXY).replace(/\/+$/, "");
  const playBtn = view.querySelector("[data-voice-play]");
  const startBtn = view.querySelector("[data-voice-start]");
  const stopBtn = view.querySelector("[data-voice-stop]");
  const muteBtn = view.querySelector("[data-voice-mute]");
  const status = view.querySelector("[data-voice-status]");
  const orb = view.querySelector("[data-voice-orb]");
  const audio = view.querySelector("[data-voice-audio]");
  const completeBtn = view.querySelector("[data-voice-complete]");
  const taskId = task?.id || "";
  let stopped = false;
  let started = false;
  let sessionCreated = false;
  let updateSent = false;
  let modelReady = false;
  let mediaStarted = false;
  let pcConnected = false;
  let pc = null;
  let localStream = null;
  let remoteStream = null;
  let audioSender = null;
  let eventChannel = null;
  const channels = new Set();
  const requestController = new AbortController();

  const setStatus = (text, tone = "") => {
    if (!status) return;
    status.textContent = text;
    status.dataset.tone = tone;
  };
  const setControls = (running) => {
    if (startBtn) startBtn.hidden = running;
    if (muteBtn) muteBtn.hidden = !running;
    if (stopBtn) stopBtn.hidden = !running;
    if (playBtn && !running) playBtn.hidden = true;
    if (orb) orb.classList.toggle("active", running);
  };
  const canIosAudio = () => {
    if (!audio) return;
    audio.play().catch(() => {
      if (playBtn) playBtn.hidden = false;
      setStatus("老师的声音被浏览器拦住了，点一下播放。", "warn");
    });
  };
  const stop = () => {
    if (stopped) return;
    stopped = true;
    requestController.abort();
    for (const channel of channels) {
      try { channel.close(); } catch { /* noop */ }
    }
    channels.clear();
    eventChannel = null;
    try { pc?.close(); } catch { /* noop */ }
    localStream?.getTracks().forEach((track) => track.stop());
    remoteStream?.getTracks().forEach((track) => track.stop());
    if (audio) {
      audio.pause();
      audio.srcObject = null;
    }
    if (voiceSession?.stop === stop) voiceSession = null;
    if (startBtn) startBtn.disabled = false;
    if (view.isConnected) {
      setControls(false);
      if (orb) orb.classList.remove("active");
    }
  };
  const fail = (message) => {
    setStatus(message, "error");
    stop();
    if (view.isConnected) {
      toast(message, 4200);
      renderVoicePage(taskId);
    }
  };
  voiceSession = { stop };

  const sendEvent = (event) => {
    if (stopped || !eventChannel || eventChannel.readyState !== "open") throw new Error("实时语音通道还没有准备好");
    eventChannel.send(JSON.stringify(event));
  };

  const maybeStartModel = () => {
    if (stopped || updateSent || !sessionCreated || !pcConnected || !eventChannel || eventChannel.readyState !== "open") return;
    updateSent = true;
    try {
      sendEvent({
        event_id: `event_${(window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`)}`,
        type: "session.update",
        session: {
          modalities: ["text", "audio"],
          voice: rt.voice || "Tina",
          instructions: voiceInstructionsFor(item),
          turn_detection: { type: "server_vad" }
        }
      });
      setStatus("正在准备小蝶老师…");
    } catch (error) {
      fail(String(error?.message || "初始化语音会话失败"));
    }
  };

  let greetingSent = false;
  const eventId = () => `event_${(window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`)}`;
  const maybeGreet = () => {
    if (stopped || greetingSent || !mediaStarted) return;
    greetingSent = true;
    window.setTimeout(() => {
      if (stopped) return;
      try {
        sendEvent({ type: "response.create", event_id: eventId() });
      } catch { /* the learner can still start speaking */ }
    }, 300);
  };

  const maybeSendMedia = async () => {
    if (stopped || mediaStarted || !modelReady || !pcConnected) return;
    const track = localStream?.getAudioTracks?.()[0];
    if (!track || !audioSender) return;
    try {
      await audioSender.replaceTrack(track);
      mediaStarted = true;
      if (completeBtn) completeBtn.hidden = false;
      setStatus("老师正在先开口…");
      if (orb) orb.classList.add("active");
      maybeGreet();
    } catch (error) {
      fail(`麦克风接入失败：${String(error?.message || "未知错误")}`);
    }
  };

  const handleEvent = (event, channel) => {
    if (stopped || !event || typeof event !== "object") return;
    switch (event.type) {
      case "session.created":
        sessionCreated = true;
        eventChannel = channel;
        maybeStartModel();
        break;
      case "session.updated":
        modelReady = true;
        maybeSendMedia();
        break;
      case "error":
        fail(String(event.error?.message || event.error || "实时语音返回了错误"));
        break;
      case "input_audio_buffer.speech_started":
        setStatus("在听你说…");
        break;
      case "response.created":
        setStatus("小蝶老师在回答…");
        break;
      case "response.done":
        setStatus("继续说吧");
        break;
      default:
        break;
    }
  };

  const bindChannel = (channel) => {
    if (!channel || stopped) return;
    channels.add(channel);
    channel.onopen = () => { if (!stopped) maybeStartModel(); };
    channel.onmessage = (event) => {
      if (stopped) return;
      let data;
      try { data = JSON.parse(event.data); } catch { return; }
      handleEvent(data, channel);
    };
    channel.onerror = () => { if (!stopped) fail("实时语音的数据通道出错了，请重新连接。"); };
    channel.onclose = () => {
      channels.delete(channel);
      if (!stopped && (channel === eventChannel || channels.size === 0)) {
        fail("实时语音连接已断开，请重新开始。");
      }
    };
    if (channel.readyState === "open") channel.onopen();
  };

  const exchangeSdp = async (offerSdp) => {
    setStatus("正在接通小蝶老师…");
    const response = await fetch(`${proxyBase}/api/realtime/sdp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/sdp",
        "X-User-Realtime-Key": rt.apiKey,
        "X-User-Realtime-Workspace": rt.workspaceId,
        "X-User-Realtime-Region": rt.region || "cn-beijing",
        "X-User-Realtime-Model": rt.model || "qwen3.8-omni-flash-realtime"
      },
      body: offerSdp,
      signal: requestController.signal
    });
    const text = await response.text();
    if (!response.ok) {
      let message = text;
      try {
        const data = JSON.parse(text);
        message = data.error || data.message || text;
      } catch { /* raw */ }
      throw new Error(String(message || `实时语音握手失败（${response.status}）`).slice(0, 300));
    }
    if (!/^v=0/m.test(text)) throw new Error("实时语音代理没有返回正确的 SDP。");
    return text.trim().replace(/\r?\n/g, "\r\n") + "\r\n";
  };

  const waitForIce = () => new Promise((resolve, reject) => {
    if (!pc || pc.iceGatheringState === "complete") { resolve(); return; }
    const timer = setTimeout(() => { finish(new Error("实时语音连接准备超时。")); }, 15000);
    const finish = (error) => {
      clearTimeout(timer);
      pc?.removeEventListener("icegatheringstatechange", check);
      requestController.signal.removeEventListener("abort", cancel);
      error ? reject(error) : resolve();
    };
    const check = () => { if (pc?.iceGatheringState === "complete") finish(); };
    const cancel = () => finish(new Error("已结束"));
    pc.addEventListener("icegatheringstatechange", check);
    requestController.signal.addEventListener("abort", cancel, { once: true });
    if (stopped) cancel();
  });

  const start = async () => {
    if (started || stopped) return;
    started = true;
    if (startBtn) startBtn.disabled = true;
    setStatus("正在请求麦克风权限…");
    if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection) {
      fail("这个浏览器不支持实时语音，请用 iPhone Safari 或桌面 Chrome。");
      return;
    }
    try {
      localStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false
      });
    } catch (error) {
      const name = error?.name || "";
      fail(name === "NotAllowedError" || name === "SecurityError"
        ? "麦克风权限没有开。请允许麦克风后重试。"
        : name === "NotFoundError"
          ? "没有找到可用的麦克风。"
          : `打不开麦克风：${String(error?.message || "未知错误")}`);
      return;
    }
    if (stopped) return;
    setControls(true);
    if (startBtn) startBtn.disabled = false;
    setStatus("正在建立实时语音连接…");

    try {
      pc = new RTCPeerConnection({ iceServers: [] });
      remoteStream = new MediaStream();
      const transceiver = pc.addTransceiver("audio", { direction: "sendrecv" });
      audioSender = transceiver.sender;
      bindChannel(pc.createDataChannel("oai-events"));
      pc.ondatachannel = ({ channel }) => bindChannel(channel);
      pc.ontrack = ({ track }) => {
        if (stopped || track.kind !== "audio") return;
        remoteStream.addTrack(track);
        if (audio) {
          audio.srcObject = remoteStream;
          canIosAudio();
        }
      };
      pc.onconnectionstatechange = () => {
        const stateName = pc?.connectionState;
        if (stateName === "connected") {
          pcConnected = true;
          maybeStartModel();
          maybeSendMedia();
        } else if (stateName === "failed" || stateName === "closed") {
          if (!stopped) fail("实时语音连接失败，请检查网络后重试。");
        }
      };
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      await waitForIce();
      if (stopped) return;
      const answer = await exchangeSdp(pc.localDescription.sdp);
      if (stopped) return;
      await pc.setRemoteDescription({ type: "answer", sdp: answer });
      setStatus("正在等待小蝶老师上线…");
    } catch (error) {
      if (!stopped) fail(String(error?.message || "实时语音连接失败"));
    }
  };

  startBtn?.addEventListener("click", () => { start(); });
  stopBtn?.addEventListener("click", () => {
    stop();
    if (view.isConnected) renderVoicePage(taskId);
  });
  muteBtn?.addEventListener("click", () => {
    const track = localStream?.getAudioTracks?.()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    muteBtn.textContent = track.enabled ? "静音" : "取消静音";
    setStatus(track.enabled ? "可以继续说了" : "已静音");
  });
  completeBtn?.addEventListener("click", () => {
    if (!task) return;
    stop();
    const result = completeTask(task.id);
    syncFocusSkillOrder();
    toast(result.already ? "这道口语任务已经完成过。" : `口语任务完成，+${result.taskReward} 金币`, 2600);
    location.hash = `#/task/${task.id}`;
  });
  playBtn?.addEventListener("click", () => {
    if (audio) {
      audio.play().then(() => { playBtn.hidden = true; }).catch(() => {});
    }
  });
  view.querySelector("[data-voice-settings-link]")?.addEventListener("click", () => {
    stop();
    location.hash = "#/settings";
  });
  if (startBtn) startBtn.addEventListener("click", () => { stopBtn?.focus(); });
  window.addEventListener("pagehide", stop, { once: true });
}

function updateDocumentTitle(name) {
  const titles = {
    home: "雅思神仙 · 90 天雅思备考",
    plan: "90 天飞升路线 · 雅思神仙",
    ai: "AI 老师 · 雅思神仙",
    me: "我的 · 雅思神仙",
    task: "今日学习 · 雅思神仙",
    settings: "设置 · 雅思神仙",
    resources: "资料与真题 · 雅思神仙",
    placement: "水平定位 · 雅思神仙",
    focus: "8.0 加练 · 雅思神仙",
    strategies: "备考攻略 · 雅思神仙",
    exam: "机考流程与答卷 · 雅思神仙",
    voice: "口语对练 · 雅思神仙"
  };
  document.title = titles[name] || titles.home;
}

function closeRouteOverlays() {
  const sheetRoot = document.getElementById("sheet-root");
  const celebrationRoot = document.getElementById("celebration-root");
  if (sheetRoot) sheetRoot.innerHTML = "";
  if (celebrationRoot) celebrationRoot.innerHTML = "";
  document.body.classList.remove("no-scroll");
}

function renderRoute(opts = {}) {
  let next = routeInfo();
  const gateActive = diagnosticsIncomplete();
  const routeTask = next.name === "task" ? getTask(next.param) : null;
  const allowedBeforePlacement = next.name === "placement"
    || next.name === "settings"
    || next.name === "resources"
    || next.name === "strategies"
    || next.name === "exam"
    || (next.name === "task" && routeTask && (routeTask.diagnostic || routeTask.type === "booking"));
  if (gateActive && !allowedBeforePlacement) {
    history.replaceState(null, "", `${location.pathname}${location.search}#/placement`);
    next = { name: "placement", param: "" };
  }
  syncFocusSkillOrder();
  const prev = lastRoute;
  const focus = ROUTE_FOCUS.has(next.name);
  const scrollBefore = window.scrollY;
  const keepScroll = Boolean(opts.keepScroll);

  if (!keepScroll) closeRouteOverlays();
  app.classList.toggle("focus-mode", focus);
  if (focus) tabbar.innerHTML = ""; else renderTabbar(next.name);
  stopVoiceSession();
  leaveTask(view);

  try {
    if (next.name === "task") {
      renderTabbar(null);
      renderTask(view, next.param);
    } else if (next.name === "home") {
      renderHome();
    } else if (next.name === "plan") {
      renderPlan();
    } else if (next.name === "ai") {
      renderAIView();
    } else if (next.name === "voice") {
      renderVoicePage(next.param);
    } else if (next.name === "me") {
      renderMe();
    } else if (next.name === "settings") {
      renderSettings();
    } else if (next.name === "resources") {
      renderResources();
    } else if (next.name === "placement") {
      renderPlacement();
    } else if (next.name === "focus") {
      renderFocus();
    } else if (next.name === "strategies") {
      renderStrategies();
    } else if (next.name === "exam") {
      renderExam();
    }
  } catch (error) {
    console.error(error);
    view.innerHTML = `<div class="card" style="margin-top:20px"><h1>这一页暂时打不开</h1><p class="sub">回到今天再试一次。</p><a class="btn btn-primary btn-sm" href="#/home">回今日</a></div>`;
  }

  updateDocumentTitle(next.name);
  lastRoute = next;

  requestAnimationFrame(() => {
    if (keepScroll) {
      window.scrollTo(0, scrollBefore);
    } else if (next.name === "plan" && prev?.name === "plan" && prev.param !== next.param) {
      view.querySelector("#plan-detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
  });
}

function bootAIStatus() {
  if (bootAIStarted) return;
  bootAIStarted = true;
  const rerender = () => {
    const active = document.activeElement;
    if (active && ["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName)) return;
    const current = routeInfo();
    if (["home", "ai", "settings"].includes(current.name)) {
      renderRoute({ keepScroll: true });
    }
  };
  refreshAIStatus().then(() => {
    rerender();
    const st = getAIStatus();
    // A saved key that was never tested should not stay "unverified" just
    // because the learner forgot to press the button. Retry quietly once per
    // page load; a successful call marks it verified.
    if (st.ready && st.verified === false && st.hasStoredKey) {
      testAIConnection().then(rerender).catch(() => {});
    }
  }).catch(() => {});
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((registration) => {
      registration.update?.();
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") registration.update?.();
      });
    }).catch(() => {});
  });
}

function boot() {
  initState();
  applyTheme();
  if (!location.hash || location.hash === "#") {
    const initial = diagnosticsIncomplete() ? "#/placement" : "#/home";
    history.replaceState(null, "", `${location.pathname}${location.search}${initial}`);
  }
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest?.("[data-open-ai-setup]");
    if (!trigger) return;
    event.preventDefault();
    openAISetupSheet();
  });
  renderRoute();
  document.getElementById("boot-fallback")?.setAttribute("hidden", "");
  window.addEventListener("hashchange", () => renderRoute());
  window.addEventListener("beforeprint", () => {
    if (document.getElementById("exam-print-area")) document.body.classList.add("printing-sheet");
  });
  window.addEventListener("afterprint", () => document.body.classList.remove("printing-sheet"));
  registerServiceWorker();
  bootAIStatus();
}

try {
  boot();
} catch (error) {
  console.error(error);
  if (typeof window.__showBootFallback === "function") {
    window.__showBootFallback(String(error?.stack || error?.message || error));
  }
}


