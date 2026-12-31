// Pure helpers: dates, IELTS band maths, labels, rewards. No DOM, no storage.
export const DAY_COUNT = 90;
export const CHECKIN_BONUS = 30;
export const TARGET_OVERALL = 8.0; // training standard; exam goal is 7.5
// Real-exam target: 7.5. The learning plan deliberately trains at 8.0 so the
// exam target has margin.
export const EXAM_GOAL_OVERALL = 7.5;
export const TARGET_SUM = 31.0;
export const TARGET_COMBO = { listening: 8.0, reading: 8.0, writing: 7.5, speaking: 7.5 };
export const TARGET_RAW = { listening: "35–36 / 40", reading: "35–36 / 40" };

export const INITIAL_BASELINE = { listening: 6.0, reading: 7.0, writing: 5.5, speaking: 6.5 };

// The user starts the 90-day plan on 2027-01-01 and targets the first IDP
// Chengdu Wuhou session after the full runway: 2027-04-03.
// Day 90 is 2027-03-31; 4/1-4/2 are buffer days. The real-exam target is 7.5,
// while all training and mock standards are set at 8.0. IDP April 2027 has
// test dates throughout the month; verify Chengdu time and seats in IDP.
export const EXAM_DEFAULTS = {
  city: "成都",
  provider: "IDP",
  examDate: "2027-04-03",
  registrationDeadline: "2027-03-29",
  registrationOpened: "2026-12-11",
  examType: "IELTS Academic · 机考"
};

export const SKILLS = ["listening", "reading", "writing", "speaking"];
export const SKILL_META = {
  listening: { label: "听力", short: "听", color: "#66b5f2", icon: "headphones" },
  reading: { label: "阅读", short: "读", color: "#9698e6", icon: "book" },
  writing: { label: "写作", short: "写", color: "#e4a75f", icon: "pen" },
  speaking: { label: "口语", short: "说", color: "#76cfc2", icon: "mic" }
};
export const TYPE_META = {
  listening: { label: "听力", skill: "L", icon: "headphones", tone: "blue" },
  reading: { label: "阅读", skill: "R", icon: "book", tone: "mint" },
  writing: { label: "写作", skill: "W", icon: "pen", tone: "amber" },
  speaking: { label: "口语", skill: "S", icon: "mic", tone: "coral" },
  vocab: { label: "语块", skill: "V", icon: "cards", tone: "violet" },
  words: { label: "单词", skill: "V", icon: "cards", tone: "violet" },
  article: { label: "方法", skill: "G", icon: "compass", tone: "sky" },
  mock: { label: "真题日", skill: "M", icon: "flag", tone: "navy" },
  paper: { label: "纸面练习", skill: "M", icon: "clipboard", tone: "sea" },
  booking: { label: "报名", skill: "M", icon: "calendar", tone: "amber" }
};

export const THEMES = [
  { id: "sky", name: "晴空蓝", cost: 0, desc: "默认的浅蓝星空配色" },
  { id: "starry", name: "星河蓝", cost: 180, desc: "多一点薰衣草色的星河" },
  { id: "moon", name: "月光蓝", cost: 180, desc: "更清冷的月光蓝" }
];

export const SHOP_ITEMS = [
  { id: "repair-card", name: "补签卡", cost: 120, icon: "ticket", desc: "最多存 3 张。昨天漏打卡时，用它把连续天数接回来。" },
  ...THEMES.filter((theme) => theme.cost > 0).map((theme) => ({
    id: `theme-${theme.id}`, name: `${theme.name}皮肤`, cost: theme.cost, icon: "drop", desc: theme.desc, themeId: theme.id
  }))
];

export const MILESTONES = [
  { days: 1, coins: 20, title: "初见礼", line: "第一片花瓣，已经落在你手里。" },
  { days: 3, coins: 30, title: "三日微风", line: "三天不断，节奏开始成形。" },
  { days: 7, coins: 50, title: "一周顺风", line: "七天，足够让耳朵和嘴巴记住一点东西。" },
  { days: 14, coins: 80, title: "双周稳飞", line: "两周了，你已经在往前飞，而不是原地打转。" },
  { days: 21, coins: 100, title: "习惯成翼", line: "21 天，学习开始变成生活的一部分。" },
  { days: 30, coins: 150, title: "满月蝶舞", line: "一个月。回头看看，你已经飞出去很远。" },
  { days: 45, coins: 180, title: "半程花路", line: "90 天过半。第一轮考核已经给你坐标，继续把弱项往前推。" },
  { days: 60, coins: 220, title: "三分之二", line: "60 天完成，还剩 30 天；把写作和口语的稳定性拉起来。" },
  { days: 75, coins: 260, title: "最后十五天", line: "75 天完成。接下来只做少数正确的事，把节奏守住。" },
  { days: 90, coins: 360, title: "破茧成蝶", line: "90 天走完。按训练标准进考场，实考目标 7.5。" }
];

export const BADGES = [
  { id: "first-step", name: "第一片花瓣", desc: "完成第一个任务", icon: "drop" },
  { id: "first-writing", name: "把笔拿起来", desc: "完成第一次写作", icon: "pen" },
  { id: "first-speaking", name: "先开口", desc: "完成第一次口语", icon: "mic" },
  { id: "listener-5", name: "耳朵醒了", desc: "完成 5 次听力练习", icon: "headphones" },
  { id: "first-mock", name: "真枪实弹", desc: "完成第一次真题模考", icon: "flag" },
  { id: "four-skills", name: "四科同飞", desc: "听说读写各练过一次", icon: "butterfly" },
  { id: "writer-3", name: "写了三篇", desc: "完成 3 次写作任务", icon: "quill" },
  { id: "streak-3", name: "三日微风", desc: "连续学习 3 天", icon: "flame" },
  { id: "streak-7", name: "一周顺风", desc: "连续学习 7 天", icon: "flame" },
  { id: "streak-14", name: "双周稳飞", desc: "连续学习 14 天", icon: "flame" },
  { id: "streak-21", name: "习惯成翼", desc: "连续学习 21 天", icon: "flame" },
  { id: "streak-30", name: "满月蝶舞", desc: "连续学习 30 天", icon: "flame" },
  { id: "streak-45", name: "冲刺花路", desc: "连续学习 45 天", icon: "flame" },
  { id: "streak-60", name: "三分之二", desc: "连续学习 60 天", icon: "flame" },
  { id: "streak-90", name: "破茧成蝶", desc: "连续学习 90 天", icon: "flame" }
];

export const WEEKDAYS_CN = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

export function pad2(n) { return String(n).padStart(2, "0"); }

export function toISO(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function todayISO(now = new Date()) {
  return toISO(now);
}

export function parseISO(iso) {
  const [y, m, d] = String(iso).split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

export function addDays(iso, days) {
  const date = parseISO(iso);
  date.setDate(date.getDate() + days);
  return toISO(date);
}

export function diffDays(fromISO, toISOString) {
  return Math.round((parseISO(toISOString) - parseISO(fromISO)) / 86400000);
}

export function formatShortDate(iso) {
  const date = parseISO(iso);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

export function formatDateCN(iso) {
  const date = parseISO(iso);
  return `${date.getMonth() + 1}月${date.getDate()}日 · ${WEEKDAYS_CN[date.getDay()]}`;
}

export function formatDateLong(iso) {
  const date = parseISO(iso);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${WEEKDAYS_CN[date.getDay()]}`;
}

export function timeAgo(isoDateTime) {
  if (!isoDateTime) return "";
  const then = new Date(isoDateTime);
  const sec = Math.max(0, Math.floor((Date.now() - then.getTime()) / 1000));
  if (sec < 60) return "刚刚";
  if (sec < 3600) return `${Math.floor(sec / 60)} 分钟前`;
  if (sec < 86400) return `${Math.floor(sec / 3600)} 小时前`;
  return `${Math.floor(sec / 86400)} 天前`;
}

export function clampBand(n) {
  return Math.max(1, Math.min(9, Math.round(Number(n) * 2) / 2));
}

export function overallBand(average) {
  return clampBand(Math.round(Number(average) * 2) / 2);
}

/** Convert a raw Listening score (out of 40) to an approximate band. */
export function listeningBand(raw) {
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  if (n >= 39) return 9.0;
  if (n >= 37) return 8.5;
  if (n >= 35) return 8.0;
  if (n >= 32) return 7.5;
  if (n >= 30) return 7.0;
  if (n >= 26) return 6.5;
  if (n >= 23) return 6.0;
  if (n >= 18) return 5.5;
  if (n >= 16) return 5.0;
  if (n >= 13) return 4.5;
  if (n >= 10) return 4.0;
  if (n >= 8) return 3.5;
  return 3.0;
}

/** Convert a raw Academic Reading score (out of 40) to an approximate band. */
export function readingBand(raw) {
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  if (n >= 39) return 9.0;
  if (n >= 37) return 8.5;
  if (n >= 35) return 8.0;
  if (n >= 33) return 7.5;
  if (n >= 30) return 7.0;
  if (n >= 27) return 6.5;
  if (n >= 23) return 6.0;
  if (n >= 19) return 5.5;
  if (n >= 15) return 5.0;
  if (n >= 13) return 4.5;
  if (n >= 10) return 4.0;
  if (n >= 8) return 3.5;
  return 3.0;
}

/** Rough diagnostic bands from short in-app tasks (6-7 questions). */
export function diagnosticListeningBand(score, total) {
  const ratio = total ? score / total : 0;
  if (ratio >= 1) return 7.5;
  if (ratio >= 0.83) return 7.0;
  if (ratio >= 0.66) return 6.5;
  if (ratio >= 0.5) return 6.0;
  return 5.5;
}

export function diagnosticReadingBand(score, total) {
  const ratio = total ? score / total : 0;
  if (ratio >= 1) return 8.0;
  if (ratio >= 0.83) return 7.5;
  if (ratio >= 0.66) return 7.0;
  if (ratio >= 0.5) return 6.5;
  return 6.0;
}

export function normalizeAnswer(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[.,;:!?()\[\]{}"“”]/g, "")
    .replace(/[-–—]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isAnswerCorrect(question, response) {
  if (response === undefined || response === null || response === "") return false;
  switch (question.type) {
    case "tfng":
      return String(response).toUpperCase() === String(question.answer).toUpperCase();
    case "yesno":
      return String(response).toUpperCase() === String(question.answer).toUpperCase();
    case "mcq":
      return Number(response) === Number(question.answer);
    case "gap": {
      const accepted = (question.answers || [question.answer]).filter(Boolean);
      const normalized = normalizeAnswer(response);
      return accepted.some((a) => normalizeAnswer(a) === normalized);
    }
    case "match":
    case "heading":
    case "map":
      return String(response).trim() === String(question.answer).trim();
    case "short":
      return (question.answers || []).some((a) => normalizeAnswer(a) === normalizeAnswer(response));
    default:
      return false;
  }
}

export function correctAnswerText(question) {
  switch (question.type) {
    case "tfng":
    case "yesno":
      return question.answer;
    case "mcq": {
      const options = question.options || [];
      const answer = options[question.answer];
      return typeof answer === "string" ? answer : answer?.text ?? String(question.answer);
    }
    case "gap":
      return (question.answers || [question.answer]).filter(Boolean).slice(0, 2).join(" / ");
    case "match":
    case "heading":
    case "map": {
      const opt = (question.options || []).find((o) => (typeof o === "string" ? o : o.label) === question.answer);
      return typeof opt === "object" ? `${question.answer} · ${opt.text}` : String(question.answer);
    }
    default:
      return "";
  }
}

export function answerLetter(index) {
  return String.fromCharCode(65 + Number(index));
}

export function formatMinutes(total) {
  const n = Math.max(0, Math.round(Number(total) || 0));
  if (n < 60) return `${n} 分钟`;
  const h = Math.floor(n / 60);
  const m = n % 60;
  return m ? `${h} 小时 ${m} 分` : `${h} 小时`;
}

export function calcCurrentStreak(checkins, today) {
  const set = new Set(checkins || []);
  let cursor = today;
  if (!set.has(cursor)) cursor = addDays(cursor, -1);
  if (!set.has(cursor)) return 0;
  let streak = 0;
  while (set.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function calcBestStreak(checkins) {
  const sorted = [...new Set(checkins || [])].sort();
  let best = 0;
  let run = 0;
  let prev = null;
  for (const date of sorted) {
    if (prev && diffDays(prev, date) === 1) run += 1;
    else run = 1;
    best = Math.max(best, run);
    prev = date;
  }
  return best;
}

export function isSameDay(a, b) { return a === b; }

export function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

export function wordCount(text) {
  const trimmed = String(text || "").trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

export function prettyBand(n) {
  if (n === null || n === undefined || !Number.isFinite(Number(n))) return "—";
  return Number(n).toFixed(1);
}

export function prettyPercent(n) {
  return `${Math.round(Number(n) || 0)}%`;
}

export function safeStorageGet(key) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}

export function safeStorageSet(key, value) {
  try { window.localStorage.setItem(key, value); return true; } catch { return false; }
}

export function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export function splitTitle(title) {
  const parts = String(title || "").split(/[：:]/);
  return parts.length > 1 ? [parts[0], parts.slice(1).join("：")] : [title, ""];
}
