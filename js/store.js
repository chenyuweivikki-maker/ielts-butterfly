// Application state, persistence and progress logic.
import {
  PLAN, TASKS, TASKS_BY_ID, getDay, getTask, setFocusSkillOrder
} from "./plan.js";
import { LEGACY_TASK_MAP } from "./plan-legacy.js";
import {
  CHECKIN_BONUS, MILESTONES, TARGET_SUM, TARGET_OVERALL, TARGET_COMBO, DAY_COUNT,
  INITIAL_BASELINE, EXAM_DEFAULTS, addDays, diffDays, todayISO, listeningBand, readingBand,
  diagnosticListeningBand, diagnosticReadingBand, calcCurrentStreak, calcBestStreak,
  clampBand, overallBand, safeStorageGet, safeStorageSet, SHOP_ITEMS, THEMES, BADGES
} from "./core.js";

const STORAGE_KEY = "ielts-butterfly-v1";
export const DEFAULT_AI_PROXY = "https://ielts-butterfly-ai.pages.dev";
const LEGACY_AI_PROXY = "https://ielts-butterfly-ai.chenyuweivikki299.workers.dev";
let state = null;
let memoryBackup = null;

function nowISO() {
  return new Date().toISOString();
}

function createDefaultState(now = todayISO()) {
  const defaultExamDate = EXAM_DEFAULTS.examDate >= now ? EXAM_DEFAULTS.examDate : addDays(now, DAY_COUNT);
  return {
    version: 1,
    createdAt: nowISO(),
    setup: {
      startDate: now,
      examDate: defaultExamDate,
      examCity: EXAM_DEFAULTS.city,
      planDates20261220: true,
      planDates20270101: true,
      planDates20270403: true,
      planStart20261231: true,
      registrationDeadline: defaultExamDate === EXAM_DEFAULTS.examDate ? EXAM_DEFAULTS.registrationDeadline : addDays(defaultExamDate, -3),
      targetOverall: TARGET_OVERALL,
      goalMinutes: 60,
      baseline: { ...INITIAL_BASELINE },
      background: "专八 60 分 · 四六级 500+ · 发音尚可但很少开口 · 听力久未练 · 阅读写作相对强、但久未系统学雅思",
      planVersion: 2,
      wordStartDay: 1,
      wordBank: "full"
    },
    settings: {
      ai: {
        enabled: true,
        baseUrl: "https://www.ccsub.net",
        model: "claude-sonnet-5-5",
        apiKey: "",
        keyVerifiedAt: "",
        keyVerifiedModel: "",
        format: "anthropic",
        proxyUrl: DEFAULT_AI_PROXY
      },
      realtime: {
        provider: "qwen",
        enabled: true,
        apiKey: "",
        workspaceId: "",
        region: "cn-beijing",
        model: "qwen3.8-omni-flash-realtime",
        voice: "Tina"
      },
      sound: true,
      theme: "sky"
    },
    completedTasks: {},
    submissions: {},
    checkedIn: [],
    checks: {},
    coins: 0,
    ledger: [],
    inventory: { repairCards: 0 },
    themes: ["sky"],
    badges: {},
    milestones: {},
    gifts: [],
    aiHistory: [],
    aiReports: {},
    reflections: {},
    focusLog: {},
    wordProgress: {},
    answerSheet: {
      listening: Array(40).fill(""),
      reading: Array(40).fill(""),
      writing: { task1: "", task2: "" }
    }
  };
}

function mergeDeep(base, saved) {
  if (Array.isArray(base)) return Array.isArray(saved) ? saved : base;
  if (base && typeof base === "object") {
    const out = { ...base };
    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
      for (const key of Object.keys(saved)) {
        out[key] = key in base ? mergeDeep(base[key], saved[key]) : saved[key];
      }
    }
    return out;
  }
  return saved === undefined ? base : saved;
}

function dayOfTaskId(id) {
  const match = /^d(\d+)-/.exec(String(id || ""));
  return match ? Number(match[1]) : 0;
}

function buildTaskIndexes() {
  const byDayRef = new Map();
  const byRef = new Map();
  for (const task of TASKS) {
    byDayRef.set(`${task.day}|${task.type}|${task.ref || ""}`, task);
    if (task.ref) {
      const key = `${task.type}|${task.ref}`;
      if (!byRef.has(key)) byRef.set(key, task);
    }
  }
  return { byDayRef, byRef };
}

function migratePlanTaskIds(merged) {
  const { byDayRef, byRef } = buildTaskIndexes();
  const resolved = new Map();
  const resolve = (id) => {
    if (resolved.has(id)) return resolved.get(id);
    const spec = LEGACY_TASK_MAP[id];
    let target = null;
    if (spec) {
      const [type, ref] = spec;
      const day = dayOfTaskId(id);
      if (type === "vocab") {
        target = TASKS.find((task) => task.day === day && task.type === "words") || TASKS.find((task) => task.type === "words");
      } else {
        target = byDayRef.get(`${day}|${type}|${ref || ""}`) || byRef.get(`${type}|${ref || ""}`) || null;
      }
    }
    const newId = target ? target.id : (spec ? `legacy:${id}` : null);
    resolved.set(id, newId);
    return newId;
  };
  const remap = (source) => {
    const out = {};
    for (const [id, value] of Object.entries(source || {})) {
      const next = resolve(id);
      if (!next) continue;
      if (!out[next] || (value?.completedAt && !out[next]?.completedAt)) out[next] = value;
    }
    return out;
  };
  merged.completedTasks = remap(merged.completedTasks);
  merged.submissions = remap(merged.submissions);
  const planDay = Math.max(1, Math.min(DAY_COUNT, diffDays(merged.setup.startDate, todayISO()) + 1));
  merged.setup.wordStartDay = planDay;
  for (let day = 1; day < planDay; day += 1) {
    const wordTask = TASKS.find((task) => task.day === day && task.type === "words");
    if (wordTask && !merged.completedTasks[wordTask.id]) {
      merged.completedTasks[wordTask.id] = { completedAt: nowISO(), coins: 0, legacy: true };
    }
  }
  merged.setup.planVersion = 2;
}

function normalizeState(saved) {
  const savedPlanVersion = Number(saved?.setup?.planVersion || 1);
  const savedPlanDates20261220 = Boolean(saved?.setup?.planDates20261220);
  const savedPlanDates20270101 = Boolean(saved?.setup?.planDates20270101);
  const savedPlanDates20270403 = Boolean(saved?.setup?.planDates20270403);
  const savedPlanStart20261231 = Boolean(saved?.setup?.planStart20261231);
  const base = createDefaultState(saved?.setup?.startDate || todayISO());
  const merged = mergeDeep(base, saved || {});
  merged.version = 1;

  // The public app ships with the Pages proxy as its default. Older builds
  // saved the workers.dev URL, which is not reachable on many China networks;
  // move that saved default once. A user-entered custom proxy is left alone.
  if (merged.settings?.ai) {
    const proxy = String(merged.settings.ai.proxyUrl || "").trim().replace(/\/+$/, "");
    if (!proxy || proxy === LEGACY_AI_PROXY) {
      const changed = proxy !== DEFAULT_AI_PROXY;
      merged.settings.ai.proxyUrl = DEFAULT_AI_PROXY;
      if (changed) {
        merged.settings.ai.keyVerifiedAt = "";
        merged.settings.ai.keyVerifiedModel = "";
      }
    }
  }

  // Soft migration from earlier blue/pink theme builds to the current blue starry skins.
  const themeMap = { blush: "sky", peach: "starry", rose: "moon", mint: "starry", sunset: "moon" };
  merged.themes = [...new Set(["sky", ...(Array.isArray(merged.themes) ? merged.themes : []).map((id) => themeMap[id] || id)])]
    .filter((id) => THEMES.some((theme) => theme.id === id));
  merged.settings.theme = themeMap[merged.settings.theme] || merged.settings.theme;
  if (!merged.themes.includes(merged.settings.theme)) merged.themes.push(merged.settings.theme || "sky");

  // Guard against malformed imports.
  merged.completedTasks = merged.completedTasks && typeof merged.completedTasks === "object" ? merged.completedTasks : {};
  merged.submissions = merged.submissions && typeof merged.submissions === "object" ? merged.submissions : {};
  merged.wordProgress = merged.wordProgress && typeof merged.wordProgress === "object" ? merged.wordProgress : {};
  merged.settings.realtime = merged.settings.realtime && typeof merged.settings.realtime === "object" ? merged.settings.realtime : {};
  merged.settings.realtime.provider = "qwen";
  merged.settings.realtime.enabled = merged.settings.realtime.enabled !== false;
  merged.settings.realtime.apiKey = String(merged.settings.realtime.apiKey || "").trim();
  merged.settings.realtime.workspaceId = String(merged.settings.realtime.workspaceId || "").trim();
  merged.settings.realtime.region = ["cn-beijing", "ap-southeast-1"].includes(merged.settings.realtime.region) ? merged.settings.realtime.region : "cn-beijing";
  merged.settings.realtime.model = String(merged.settings.realtime.model || "qwen3.8-omni-flash-realtime").trim() || "qwen3.8-omni-flash-realtime";
  merged.settings.realtime.voice = String(merged.settings.realtime.voice || "Tina").trim() || "Tina";
  merged.checkedIn = [...new Set(Array.isArray(merged.checkedIn) ? merged.checkedIn.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)) : [])].sort();
  merged.checks = merged.checks && typeof merged.checks === "object" ? merged.checks : {};
  merged.coins = Math.max(0, Number(merged.coins) || 0);
  merged.ledger = Array.isArray(merged.ledger) ? merged.ledger.slice(-200) : [];
  merged.inventory = { repairCards: Math.max(0, Math.min(3, Number(merged.inventory?.repairCards) || 0)) };
  merged.badges = merged.badges && typeof merged.badges === "object" ? merged.badges : {};
  merged.milestones = merged.milestones && typeof merged.milestones === "object" ? merged.milestones : {};
  merged.gifts = Array.isArray(merged.gifts) ? merged.gifts : [];
  merged.aiHistory = Array.isArray(merged.aiHistory) ? merged.aiHistory.slice(-120) : [];
  merged.aiReports = merged.aiReports && typeof merged.aiReports === "object" ? merged.aiReports : {};
  if (!/^\d{4}-\d{2}-\d{2}$/.test(merged.setup.startDate)) merged.setup.startDate = todayISO();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(merged.setup.examDate)) merged.setup.examDate = addDays(merged.setup.startDate, DAY_COUNT);
  if (diffDays(merged.setup.startDate, merged.setup.examDate) < 0) merged.setup.examDate = addDays(merged.setup.startDate, DAY_COUNT);
  // One-time move from the legacy 12/15 or 12/18 starts to the 12/20 restart,
  // and from the old 2/13 or 2/17 targets to IDP 2/19. Progress and scores stay.
  if (!savedPlanDates20261220) {
    const legacyStart = merged.setup.startDate === "2026-12-15" || merged.setup.startDate === "2026-12-18";
    const legacyExam = merged.setup.examDate === "2027-02-13" || merged.setup.examDate === "2027-02-17";
    if (legacyStart || legacyExam) {
      merged.setup.startDate = "2026-12-20";
      merged.setup.examDate = "2027-02-19";
      merged.setup.registrationDeadline = "2027-02-14";
    }
    merged.setup.planDates20261220 = true;
  }
  if (savedPlanVersion < 2) migratePlanTaskIds(merged);
  if (!savedPlanDates20270101) {
    const beforeNewYear = merged.setup.startDate < "2027-01-01";
    const oldTarget = merged.setup.examDate === "2027-02-19";
    if (beforeNewYear || oldTarget) {
      if (beforeNewYear) merged.setup.startDate = "2027-01-01";
      merged.setup.examDate = "2027-03-06";
      merged.setup.registrationDeadline = "2027-03-01";
      merged.setup.wordStartDay = Math.max(1, Math.min(DAY_COUNT, diffDays(merged.setup.startDate, todayISO()) + 1));
      for (const [id, record] of Object.entries(merged.completedTasks || {})) {
        if (record?.legacy && TASKS_BY_ID.get(id)?.type === "words") delete merged.completedTasks[id];
      }
    }
    merged.setup.planDates20270101 = true;
  }
  if (!savedPlanDates20270403) {
    const oldTarget = merged.setup.examDate === "2027-03-06";
    if (oldTarget) {
      merged.setup.examDate = "2027-04-03";
      merged.setup.registrationDeadline = "2027-03-29";
    }
    merged.setup.planDates20270403 = true;
  }
  if (!savedPlanStart20261231) {
    if (merged.setup.startDate === "2027-01-01") merged.setup.startDate = "2026-12-31";
    merged.setup.planStart20261231 = true;
  }
  merged.setup.wordStartDay = Math.max(1, Math.min(DAY_COUNT, Number(merged.setup.wordStartDay) || 1));
  merged.setup.wordBank = merged.setup.wordBank === "core" ? "core" : "full";
  merged.setup.examCity = String(merged.setup.examCity || EXAM_DEFAULTS.city).trim() || EXAM_DEFAULTS.city;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(merged.setup.registrationDeadline || "")) {
    merged.setup.registrationDeadline = addDays(merged.setup.examDate, -3);
  }
  if (diffDays(merged.setup.registrationDeadline, merged.setup.examDate) < 0) {
    merged.setup.registrationDeadline = addDays(merged.setup.examDate, -3);
  }
  for (const key of Object.keys(INITIAL_BASELINE)) {
    merged.setup.baseline[key] = clampBand(merged.setup.baseline?.[key] ?? INITIAL_BASELINE[key]);
  }
  merged.setup.goalMinutes = Math.max(30, Math.min(240, Number(merged.setup.goalMinutes) || 60));
  merged.setup.targetOverall = TARGET_OVERALL;
  if (!merged.settings.theme || !merged.themes.includes(merged.settings.theme)) merged.settings.theme = "sky";
  const savedSheet = merged.answerSheet || {};
  merged.answerSheet = {
    listening: Array.from({ length: 40 }, (_, index) => String(Array.isArray(savedSheet.listening) ? savedSheet.listening[index] ?? "" : "")),
    reading: Array.from({ length: 40 }, (_, index) => String(Array.isArray(savedSheet.reading) ? savedSheet.reading[index] ?? "" : "")),
    writing: {
      task1: String(savedSheet.writing?.task1 || ""),
      task2: String(savedSheet.writing?.task2 || "")
    }
  };
  return merged;
}

export function initState() {
  if (state) return state;
  let raw = null;
  try {
    raw = safeStorageGet(STORAGE_KEY);
  } catch {
    raw = memoryBackup;
  }
  if (!raw && memoryBackup) raw = memoryBackup;
  try {
    state = raw ? normalizeState(JSON.parse(raw)) : createDefaultState();
  } catch {
    state = createDefaultState();
  }
  saveState();
  return state;
}

export function getState() {
  return state || initState();
}

export function saveState() {
  const serialized = JSON.stringify(getState());
  memoryBackup = serialized;
  return safeStorageSet(STORAGE_KEY, serialized);
}

export function replaceState(next) {
  state = normalizeState(next);
  saveState();
  return state;
}

export function resetState() {
  state = createDefaultState();
  memoryBackup = null;
  saveState();
  return state;
}

export function exportPayload() {
  const copy = JSON.parse(JSON.stringify(getState()));
  if (copy.settings?.ai) {
    copy.settings.ai.apiKey = "";
    copy.settings.ai.keyVerifiedAt = "";
    copy.settings.ai.keyVerifiedModel = "";
  }
  if (copy.settings?.realtime) copy.settings.realtime.apiKey = "";
  copy.exportedAt = new Date().toISOString();
  copy.app = "ielts-butterfly";
  return copy;
}

export function importPayload(input) {
  const parsed = typeof input === "string" ? JSON.parse(input) : input;
  if (!parsed || typeof parsed !== "object" || !parsed.setup || !parsed.completedTasks) {
    throw new Error("这不是本 App 导出的备份文件");
  }
  state = normalizeState(parsed);
  saveState();
  return state;
}

// ---------- dates / plan position ----------

export function planDayForDate(dateISO = todayISO()) {
  return diffDays(getState().setup.startDate, dateISO) + 1;
}

export function dateForPlanDay(dayNo) {
  return addDays(getState().setup.startDate, Number(dayNo) - 1);
}

export function todayContext(dateISO = todayISO()) {
  const raw = planDayForDate(dateISO);
  const mode = raw < 1 ? "before" : raw > DAY_COUNT ? "after" : "active";
  const dayNo = mode === "before" ? 1 : mode === "after" ? DAY_COUNT : raw;
  return {
    date: dateISO,
    raw,
    mode,
    dayNo,
    day: getDay(dayNo),
    examIn: diffDays(dateISO, getState().setup.examDate),
    isExamDay: dateISO === getState().setup.examDate
  };
}

export function tasksDoneForDay(dayNo) {
  const day = typeof dayNo === "object" && dayNo ? dayNo : getDay(dayNo);
  if (!day) return { done: 0, total: 0, all: false };
  const tasks = day.tasks.filter((task) => !task.optional);
  const done = tasks.filter((task) => Boolean(getState().completedTasks[task.id])).length;
  return { done, total: tasks.length, all: done === tasks.length };
}

export function isTaskDone(taskId) {
  return Boolean(getState().completedTasks[taskId]);
}

export function shiftPlanFromDay(dayNo, { shiftExam = true, dateISO = todayISO() } = {}) {
  const s = getState();
  const n = Number(dayNo);
  if (!Number.isInteger(n) || n < 1 || n > DAY_COUNT) return { ok: false, error: "请选择 1–90 天之间的计划日。" };
  const todayDay = planDayForDate(dateISO);
  if (todayDay <= n) return { ok: false, error: "只能从今天之前的未完成日开始顺延。" };
  if (tasksDoneForDay(n).all) return { ok: false, error: "这一天已经完成，不需要从这一天顺延。" };
  const days = todayDay - n;
  s.setup.startDate = addDays(s.setup.startDate, days);
  if (shiftExam) {
    s.setup.examDate = addDays(s.setup.examDate, days);
    s.setup.registrationDeadline = addDays(s.setup.registrationDeadline, days);
  }
  saveState();
  return {
    ok: true,
    dayNo: n,
    shiftDays: days,
    startDate: s.setup.startDate,
    examDate: s.setup.examDate,
    registrationDeadline: s.setup.registrationDeadline,
    examShifted: Boolean(shiftExam)
  };
}

export function getSubmission(taskId) {
  return getState().submissions[taskId] || null;
}

export function saveSubmission(taskId, data) {
  const s = getState();
  s.submissions[taskId] = { ...(s.submissions[taskId] || {}), ...data, at: data.at || nowISO() };
  saveState();
  return s.submissions[taskId];
}

export function isCheckedIn(dateISO = todayISO()) {
  return getState().checkedIn.includes(dateISO);
}

export function currentStreak(dateISO = todayISO()) {
  return calcCurrentStreak(getState().checkedIn, dateISO);
}

export function bestStreak() {
  return calcBestStreak(getState().checkedIn);
}

// ---------- badges / rewards ----------

function unlockBadges() {
  const s = getState();
  const completedTasks = Object.keys(s.completedTasks);
  const taskTypes = completedTasks.map((id) => getTask(id)).filter(Boolean);
  const typeCount = (type) => taskTypes.filter((t) => t.type === type).length;
  const skills = new Set(taskTypes.map((t) => t.skill));
  const streak = calcCurrentStreak(s.checkedIn, todayISO());
  const checks = {
    "first-step": completedTasks.length >= 1,
    "first-writing": typeCount("writing") >= 1,
    "first-speaking": typeCount("speaking") >= 1,
    "listener-5": typeCount("listening") >= 5,
    "first-mock": typeCount("mock") >= 1,
    "four-skills": ["L", "R", "W", "S"].every((skill) => skills.has(skill)),
    "writer-3": typeCount("writing") >= 3,
    "streak-3": streak >= 3,
    "streak-7": streak >= 7,
    "streak-14": streak >= 14,
    "streak-21": streak >= 21,
    "streak-30": streak >= 30,
    "streak-45": streak >= 45,
    "streak-60": streak >= 60
  };
  const newly = [];
  for (const [id, unlocked] of Object.entries(checks)) {
    if (unlocked && !s.badges[id]) {
      s.badges[id] = nowISO();
      newly.push(id);
    }
  }
  return newly;
}

function claimMilestones(streak) {
  const s = getState();
  const gifts = [];
  for (const milestone of MILESTONES) {
    if (!s.milestones[String(milestone.days)] && streak >= milestone.days) {
      s.milestones[String(milestone.days)] = nowISO();
      s.coins += milestone.coins;
      s.ledger.push({ at: nowISO(), amount: milestone.coins, reason: `礼物 · ${milestone.title}`, type: "gift" });
      const gift = { at: nowISO(), days: milestone.days, title: milestone.title, coins: milestone.coins, line: milestone.line };
      s.gifts.push(gift);
      gifts.push(gift);
    }
  }
  return gifts;
}

function maybeCheckin(dateISO, { allowRepair = false } = {}) {
  const s = getState();
  const dayNo = planDayForDate(dateISO);
  if (!allowRepair && (dayNo < 1 || dayNo > DAY_COUNT)) return null;
  if (s.checkedIn.includes(dateISO)) return null;
  const status = tasksDoneForDay(Math.min(DAY_COUNT, Math.max(1, dayNo)));
  if (!status.all) return null;

  s.checkedIn.push(dateISO);
  s.checkedIn.sort();
  s.coins += CHECKIN_BONUS;
  s.ledger.push({ at: nowISO(), amount: CHECKIN_BONUS, reason: "每日打卡奖励", type: "checkin" });
  const streak = calcCurrentStreak(s.checkedIn, dateISO);
  const gifts = claimMilestones(streak);
  const newBadges = unlockBadges();
  const check = {
    checkedAt: nowISO(),
    bonus: CHECKIN_BONUS,
    streak,
    giftDays: gifts.map((g) => g.days)
  };
  s.checks[dateISO] = { ...(s.checks[dateISO] || {}), ...check, repaired: false };
  s.ledger = s.ledger.slice(-200);
  saveState();
  return { type: "checkin", date: dateISO, bonus: CHECKIN_BONUS, streak, gifts, newBadges };
}

export function syncTodayCheckin(dateISO = todayISO()) {
  return maybeCheckin(dateISO);
}

export function completeTask(taskId) {
  const s = getState();
  const task = getTask(taskId);
  if (!task) throw new Error(`任务不存在：${taskId}`);
  const already = Boolean(s.completedTasks[taskId]);
  let taskReward = 0;
  if (!already) {
    s.completedTasks[taskId] = { completedAt: nowISO(), coins: task.coins };
    s.coins += task.coins;
    taskReward = task.coins;
    s.ledger.push({ at: nowISO(), amount: task.coins, reason: `完成任务 · ${task.title}`, type: "task" });
    s.ledger = s.ledger.slice(-200);
  }
  const taskBadges = unlockBadges();
  let checkinEvent = null;
  const today = todayISO();
  const context = todayContext(today);
  if (context.mode === "active" && context.dayNo === task.day) {
    checkinEvent = maybeCheckin(today);
  }
  saveState();
  const newBadges = [...new Set([...taskBadges, ...(checkinEvent?.newBadges || [])])];
  return {
    already,
    taskId,
    task,
    taskReward,
    coinsEarned: (already ? 0 : task.coins) + (checkinEvent ? checkinEvent.bonus + (checkinEvent.gifts || []).reduce((sum, g) => sum + g.coins, 0) : 0),
    checkin: checkinEvent,
    newBadges
  };
}

export function canRepairYesterday(dateISO = todayISO()) {
  const s = getState();
  if (s.inventory.repairCards <= 0) return { ok: false, reason: "还没有补签卡，可以在奖励商店用金币换。" };
  const yesterday = addDays(dateISO, -1);
  if (s.checkedIn.includes(yesterday)) return { ok: false, reason: "昨天已经打过卡啦。" };
  if (diffDays(s.setup.startDate, yesterday) < 0) return { ok: false, reason: "昨天还没到计划开始日。" };
  if (diffDays(s.setup.startDate, yesterday) >= DAY_COUNT) return { ok: false, reason: "计划已经结束，不需要补签。" };
  const dayBefore = addDays(yesterday, -1);
  const chainExists = s.checkedIn.includes(dayBefore) || s.checkedIn.includes(dateISO);
  if (!chainExists) return { ok: false, reason: "需要昨天前后至少有一天已打卡，补签才有意义。" };
  return { ok: true, reason: "", yesterday };
}

export function useRepairCard(dateISO = todayISO()) {
  const s = getState();
  const eligible = canRepairYesterday(dateISO);
  if (!eligible.ok) return { ok: false, error: eligible.reason };
  const yesterday = eligible.yesterday;
  s.inventory.repairCards -= 1;
  s.checkedIn.push(yesterday);
  s.checkedIn.sort();
  s.checks[yesterday] = { checkedAt: nowISO(), bonus: 0, repaired: true, repairedAt: nowISO() };
  s.ledger.push({ at: nowISO(), amount: 0, reason: "使用补签卡", type: "repair" });
  const streak = calcCurrentStreak(s.checkedIn, dateISO);
  const newBadges = unlockBadges();
  saveState();
  return { ok: true, streak, newBadges };
}

export function getWordProgress() {
  return getState().wordProgress || {};
}

export function recordWordReview(cardId, known, dateISO = todayISO()) {
  const s = getState();
  if (!s.wordProgress) s.wordProgress = {};
  const prev = s.wordProgress[cardId] || { streak: 0, seen: false, lapses: 0 };
  const intervals = [1, 3, 7, 14, 30];
  const streak = known ? Math.max(0, Number(prev.streak) || 0) + 1 : 0;
  const dueDate = addDays(dateISO, known ? intervals[Math.min(Math.max(0, streak - 1), intervals.length - 1)] : 1);
  s.wordProgress[cardId] = {
    seen: true,
    known: Boolean(known),
    streak,
    dueDate,
    lastDate: dateISO,
    lapses: (Number(prev.lapses) || 0) + (known ? 0 : 1),
    updatedAt: nowISO()
  };
  saveState();
  return s.wordProgress[cardId];
}

export function getFocusLog(dateISO = todayISO()) {
  return getState().focusLog?.[dateISO] || null;
}

export function completeFocus(dateISO = todayISO(), drillIds = []) {
  const s = getState();
  const ability = getAbility();
  if (!ability.diagnosticsDone) return { ok: false, error: "先完成四项定位测，再开启 8.0 加练。" };
  if (s.focusLog?.[dateISO]) return { ok: true, already: true, coins: 0, skill: ability.weakest };
  if (!s.focusLog) s.focusLog = {};
  const now = nowISO();
  const ids = (Array.isArray(drillIds) ? drillIds : [drillIds]).map((id) => String(id || "")).filter(Boolean);
  const skills = (ability.weakestSkills?.length ? ability.weakestSkills : [ability.weakest]).slice(0, 2);
  const coins = 10;
  s.focusLog[dateISO] = { at: now, skill: ability.weakest, skills, drillId: ids[0] || "", drillIds: ids, coins };
  s.coins += coins;
  s.ledger.push({ at: now, amount: coins, reason: "完成 8.0 加练", type: "focus" });
  s.ledger = s.ledger.slice(-200);
  saveState();
  return { ok: true, already: false, coins, skill: ability.weakest, skills };
}

// ---------- practice answer sheet ----------

export function getAnswerSheet() {
  const sheet = getState().answerSheet;
  return {
    listening: [...sheet.listening],
    reading: [...sheet.reading],
    writing: { ...sheet.writing }
  };
}

export function setAnswerSheetAnswer(section, number, value) {
  const s = getState();
  if (!["listening", "reading"].includes(section)) return;
  const index = Number(number) - 1;
  if (!Number.isInteger(index) || index < 0 || index >= 40) return;
  s.answerSheet[section][index] = String(value || "").slice(0, 120);
  saveState();
}

export function setWritingAnswer(taskKey, value) {
  if (!["task1", "task2"].includes(taskKey)) return;
  const s = getState();
  s.answerSheet.writing[taskKey] = String(value || "");
  saveState();
}

export function clearAnswerSheetSection(section) {
  const s = getState();
  if (section === "writing") s.answerSheet.writing = { task1: "", task2: "" };
  else if (["listening", "reading"].includes(section)) s.answerSheet[section] = Array(40).fill("");
  saveState();
}

export function buyShopItem(itemId) {
  const s = getState();
  const found = SHOP_ITEMS.find((i) => i.id === itemId);
  if (!found) return { ok: false, error: "商品不存在。" };
  if (s.coins < found.cost) return { ok: false, error: `还差 ${found.cost - s.coins} 金币。` };
  if (itemId === "repair-card") {
    if (s.inventory.repairCards >= 3) return { ok: false, error: "补签卡最多存 3 张。" };
    s.coins -= found.cost;
    s.inventory.repairCards += 1;
    s.ledger.push({ at: nowISO(), amount: -found.cost, reason: "购买 · 补签卡", type: "shop" });
  } else {
    const themeId = found.themeId;
    if (!themeId) return { ok: false, error: "商品需要皮肤信息。" };
    if (s.themes.includes(themeId)) return { ok: false, error: "已经拥有这个皮肤了。" };
    s.coins -= found.cost;
    s.themes.push(themeId);
    s.settings.theme = themeId;
    s.ledger.push({ at: nowISO(), amount: -found.cost, reason: `购买 · ${THEMES?.find((t) => t.id === themeId)?.name || "主题"}皮肤`, type: "shop" });
  }
  s.ledger = s.ledger.slice(-200);
  saveState();
  return { ok: true };
}

export function equipTheme(themeId) {
  const s = getState();
  if (!s.themes.includes(themeId)) return false;
  s.settings.theme = themeId;
  saveState();
  return true;
}

// ---------- settings ----------

export function updateSetup(patch) {
  const s = getState();
  const next = { ...s.setup, ...patch, baseline: { ...s.setup.baseline, ...(patch.baseline || {}) } };
  if (/^\d{4}-\d{2}-\d{2}$/.test(next.startDate)) s.setup.startDate = next.startDate;
  if (/^\d{4}-\d{2}-\d{2}$/.test(next.examDate)) s.setup.examDate = next.examDate;
  if (diffDays(s.setup.startDate, s.setup.examDate) < 0) {
    return { ok: false, error: "考试日不能早于开始日。" };
  }
  if (typeof next.examCity === "string") s.setup.examCity = next.examCity.trim() || EXAM_DEFAULTS.city;
  if (next.registrationDeadline !== undefined) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(next.registrationDeadline)) {
      return { ok: false, error: "报名截止日格式不对。" };
    }
    s.setup.registrationDeadline = next.registrationDeadline;
  }
  if (diffDays(s.setup.registrationDeadline, s.setup.examDate) < 0) {
    return { ok: false, error: "报名截止日不能晚于考试日。" };
  }
  if (next.goalMinutes) s.setup.goalMinutes = Math.max(30, Math.min(240, Number(next.goalMinutes) || 60));
  for (const key of Object.keys(INITIAL_BASELINE)) {
    if (next.baseline[key] !== undefined) s.setup.baseline[key] = clampBand(next.baseline[key]);
  }
  if (next.targetOverall) s.setup.targetOverall = clampBand(next.targetOverall);
  if (typeof next.background === "string") s.setup.background = next.background;
  if (next.wordBank === "core" || next.wordBank === "full") s.setup.wordBank = next.wordBank;
  saveState();
  return { ok: true };
}

export function restorePlacement(scores = {}) {
  const s = getState();
  const normalized = {};
  for (const skill of ["listening", "reading", "writing", "speaking"]) {
    const value = Number(scores?.[skill]);
    if (!Number.isFinite(value)) return { ok: false, error: "四科分数都要填。" };
    normalized[skill] = clampBand(value);
  }
  const now = nowISO();
  const diagnosticTasks = TASKS.filter((task) => task.diagnostic);
  for (const task of diagnosticTasks) {
    if (!s.completedTasks[task.id]) {
      s.completedTasks[task.id] = { completedAt: now, coins: 0, restored: true };
    }
  }
  s.setup.baseline = { ...s.setup.baseline, ...normalized };
  s.setup.restoredPlacement = { scores: normalized, at: now };
  saveState();
  return { ok: true, scores: normalized };
}

export function setAISettings(patch) {
  const s = getState();
  const previous = s.settings.ai;
  const ai = { ...previous, ...patch };
  ai.baseUrl = String(ai.baseUrl || "").trim().replace(/\/+$/, "");
  ai.model = String(ai.model || "").trim();
  ai.proxyUrl = String(ai.proxyUrl || "").trim().replace(/\/+$/, "");
  ai.apiKey = String(ai.apiKey || "").trim();
  ai.format = ["anthropic", "openai"].includes(ai.format) ? ai.format : "anthropic";
  const changed = ["baseUrl", "model", "format", "proxyUrl", "apiKey"].some((key) => String(previous[key] || "") !== String(ai[key] || ""));
  if (changed) {
    ai.keyVerifiedAt = "";
    ai.keyVerifiedModel = "";
  }
  s.settings.ai = ai;
  saveState();
  return ai;
}

export function setRealtimeSettings(patch = {}) {
  const s = getState();
  const previous = s.settings.realtime || {};
  const rt = { ...previous, ...patch };
  rt.provider = "qwen";
  rt.enabled = rt.enabled !== false;
  rt.apiKey = String(rt.apiKey || "").trim();
  rt.workspaceId = String(rt.workspaceId || "").trim();
  rt.region = ["cn-beijing", "ap-southeast-1"].includes(rt.region) ? rt.region : "cn-beijing";
  rt.model = String(rt.model || "qwen3.8-omni-flash-realtime").trim() || "qwen3.8-omni-flash-realtime";
  rt.voice = String(rt.voice || "Tina").trim() || "Tina";
  s.settings.realtime = rt;
  saveState();
  return rt;
}

export function markAIKeyVerified(model = "") {
  const s = getState();
  const ai = s.settings.ai;
  const verifiedModel = String(model || ai.model || "").trim();
  if (ai.keyVerifiedAt && ai.keyVerifiedModel === verifiedModel) return;
  ai.keyVerifiedAt = nowISO();
  ai.keyVerifiedModel = verifiedModel;
  saveState();
}

export function setBooleanSetting(key, value) {
  const s = getState();
  s.settings[key] = Boolean(value);
  saveState();
}

export function setTheme(themeId) {
  return equipTheme(themeId);
}

export function appendAIHistory(entry) {
  const s = getState();
  s.aiHistory.push({ ...entry, at: entry.at || nowISO() });
  s.aiHistory = s.aiHistory.slice(-120);
  saveState();
}

export function clearAIHistory() {
  const s = getState();
  s.aiHistory = [];
  saveState();
}

export function saveAIReport(dateISO, report) {
  const s = getState();
  s.aiReports[dateISO] = { ...report, at: nowISO() };
  saveState();
}

export function setReflection(dateISO, text) {
  const s = getState();
  s.reflections[dateISO] = String(text || "").slice(0, 1000);
  saveState();
}

// ---------- diagnostics & ability ----------

function allTaskSubmissions(type) {
  const s = getState();
  return Object.entries(s.submissions)
    .map(([taskId, submission]) => ({ task: getTask(taskId), submission, taskId }))
    .filter(({ task }) => task && task.type === type && task.diagnostic);
}

function mockMeasurements(skill) {
  const s = getState();
  const items = [];
  for (const [taskId, sub] of Object.entries(s.submissions)) {
    const task = getTask(taskId);
    if (!task || task.type !== "mock") continue;
    const kind = sub.kind || (task.ref.startsWith("m20-1-l") ? "l" : "lr");
    let raw = null;
    if (skill === "listening" && (kind === "lr" || kind === "l")) raw = sub.listeningRaw;
    if (skill === "reading" && (kind === "lr" || kind === "r")) raw = sub.readingRaw;
    if (raw === null || raw === undefined || raw === "") continue;
    const band = skill === "listening" ? listeningBand(raw) : readingBand(raw);
    if (band !== null) items.push({ band, at: sub.at || "", raw, source: "mock" });
  }
  return items.sort((a, b) => String(a.at).localeCompare(String(b.at)));
}

function feedbackMeasurements(skill) {
  const s = getState();
  const kind = skill === "writing" ? "writing" : "speaking";
  return Object.entries(s.submissions)
    .map(([taskId, sub]) => ({ task: getTask(taskId), sub }))
    .filter(({ task, sub }) => {
      if (!task || task.type !== kind) return false;
      if (!sub.feedback || typeof sub.feedback.overall !== "number") return false;
      if (kind === "writing" && (task.mode === "plan" || sub.mode === "plan")) return false;
      return true;
    })
    .map(({ sub }) => ({ band: clampBand(sub.feedback.overall), at: sub.at || "", source: sub.source || "local" }))
    .sort((a, b) => String(a.at).localeCompare(String(b.at)));
}

function diagnosticMeasurements(skill) {
  const s = getState();
  const items = [];
  for (const { task, submission } of allTaskSubmissions(skill)) {
    if (skill === "listening" || skill === "reading") {
      if (typeof submission.score !== "number" || !submission.total) continue;
      const band = skill === "listening"
        ? diagnosticListeningBand(submission.score, submission.total)
        : diagnosticReadingBand(submission.score, submission.total);
      items.push({ band, at: submission.at || "", source: "diagnostic" });
    }
  }
  return items.sort((a, b) => String(a.at).localeCompare(String(b.at)));
}

export function getAbility() {
  const s = getState();
  const bands = {};
  const sources = {};
  const detail = {};
  const restored = s.setup.restoredPlacement?.scores && typeof s.setup.restoredPlacement.scores === "object"
    ? s.setup.restoredPlacement.scores
    : null;

  for (const skill of ["listening", "reading"]) {
    const mocks = mockMeasurements(skill);
    const diag = diagnosticMeasurements(skill);
    let data;
    if (mocks.length) {
      const last = mocks.slice(-2);
      data = last.reduce((sum, x) => sum + x.band, 0) / last.length;
      sources[skill] = last.length > 1 ? "最近 2 次模考" : "最近 1 次模考";
      detail[skill] = { measurements: last, kind: "mock" };
    } else if (diag.length) {
      data = diag[diag.length - 1].band;
      sources[skill] = "首次摸底";
      detail[skill] = { measurements: diag, kind: "diagnostic" };
    } else if (restored && Number.isFinite(Number(restored[skill]))) {
      data = restored[skill];
      sources[skill] = "手动恢复";
      detail[skill] = { measurements: [], kind: "restored" };
    } else {
      data = s.setup.baseline[skill];
      sources[skill] = "背景预估";
      detail[skill] = { measurements: [], kind: "baseline" };
    }
    bands[skill] = clampBand(data);
  }

  for (const skill of ["writing", "speaking"]) {
    const items = feedbackMeasurements(skill);
    if (items.length) {
      const last = items.slice(-2);
      const data = last.reduce((sum, x) => sum + x.band, 0) / last.length;
      bands[skill] = clampBand(data);
      sources[skill] = last.length > 1 ? "最近 2 次评分" : "最近 1 次评分";
      detail[skill] = { measurements: last, kind: "feedback" };
    } else if (restored && Number.isFinite(Number(restored[skill]))) {
      bands[skill] = clampBand(restored[skill]);
      sources[skill] = "手动恢复";
      detail[skill] = { measurements: [], kind: "restored" };
    } else {
      bands[skill] = clampBand(s.setup.baseline[skill]);
      sources[skill] = "背景预估";
      detail[skill] = { measurements: [], kind: "baseline" };
    }
  }

  const sum = bands.listening + bands.reading + bands.writing + bands.speaking;
  const overall = overallBand(sum / 4);
  const diagnosticTasks = TASKS.filter((t) => t.diagnostic);
  const diagnosticDone = diagnosticTasks.filter((t) => Boolean(s.completedTasks[t.id])).length;
  const diagnosticsDone = diagnosticDone === diagnosticTasks.length;

  const gaps = {};
  for (const skill of ["listening", "reading", "writing", "speaking"]) {
    gaps[skill] = Math.round((TARGET_COMBO[skill] - bands[skill]) * 10) / 10;
  }
  const priority = { listening: 0, speaking: 1, writing: 2, reading: 3 };
  const maxGap = Math.max(...Object.values(gaps));
  const weakestSkills = Object.keys(gaps)
    .filter((skill) => gaps[skill] === maxGap)
    .sort((a, b) => bands[a] - bands[b] || priority[a] - priority[b]);
  const weakest = weakestSkills[0];

  return {
    bands,
    sources,
    detail,
    overall,
    sum: Math.round(sum * 10) / 10,
    targetOverall: TARGET_OVERALL,
    targetSum: TARGET_SUM,
    gapSum: Math.round((TARGET_SUM - sum) * 10) / 10,
    gapOverall: Math.round((TARGET_OVERALL - overall) * 10) / 10,
    gaps,
    weakest,
    weakestSkills,
    diagnosticsDone,
    diagnosticsProgress: { done: diagnosticDone, total: diagnosticTasks.length },
    confidence: diagnosticsDone
      ? (Object.values(detail).every((d) => d.kind === "restored")
        ? "手动恢复"
        : Object.values(detail).some((d) => d.kind === "mock")
          ? "摸底 + 模考"
          : "摸底 + 练习评分")
      : "背景预估"
  };
}

// Keep daily task order aligned with the current placement result. Calls are
// explicit so screens compute the order before calling getDay/todayContext.
export function syncFocusSkillOrder() {
  const ability = getAbility();
  if (!ability.diagnosticsDone) {
    setFocusSkillOrder(null);
    return;
  }
  const tie = { listening: 0, speaking: 1, writing: 2, reading: 3 };
  const order = ["listening", "reading", "writing", "speaking"].sort((a, b) => {
    const gapDiff = ability.gaps[b] - ability.gaps[a];
    const bandDiff = (ability.bands?.[a] ?? 0) - (ability.bands?.[b] ?? 0);
    return gapDiff || bandDiff || tie[a] - tie[b];
  });
  setFocusSkillOrder(order);
}

// ---------- aggregates for home / me ----------

export function getStats() {
  const s = getState();
  const completed = Object.keys(s.completedTasks).map((id) => getTask(id)).filter(Boolean);
  const byType = (type) => completed.filter((t) => t.type === type).length;
  const bySkill = { L: 0, R: 0, W: 0, S: 0, V: 0, G: 0, M: 0 };
  completed.forEach((t) => { bySkill[t.skill] = (bySkill[t.skill] || 0) + 1; });
  const completedDays = PLAN.filter((d) => d.tasks.filter((t) => !t.optional).every((t) => s.completedTasks[t.id])).length;
  const minutes = completed.reduce((sum, t) => sum + t.minutes, 0);
  return {
    tasks: completed.length,
    completedDays,
    minutes,
    streak: currentStreak(),
    best: bestStreak(),
    checkins: s.checkedIn.length,
    listening: byType("listening"),
    reading: byType("reading"),
    writing: byType("writing"),
    speaking: byType("speaking"),
    mock: byType("mock"),
    paper: byType("paper"),
    vocab: byType("vocab"),
    words: byType("words"),
    article: byType("article"),
    bySkill
  };
}

export function getBadgeList() {
  const s = getState();
  return BADGES.map((badge) => ({ ...badge, unlocked: Boolean(s.badges[badge.id]), at: s.badges[badge.id] || null }));
}

export function getEligibleRepairInfo() {
  return canRepairYesterday(todayISO());
}

export function getShopState() {
  const s = getState();
  return {
    coins: s.coins,
    repairCards: s.inventory.repairCards,
    themes: s.themes,
    theme: s.settings.theme
  };
}

export { STORAGE_KEY, CHECKIN_BONUS, TARGET_SUM };
