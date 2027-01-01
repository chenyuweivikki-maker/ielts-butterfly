// Generate the full 90-day plan table with dates and materials.
// The user's current plan starts on 2026-12-31, so 2027-01-01 is Day 2.
import fs from "node:fs";
import { PLAN, PHASES } from "../js/plan.js";
import { addDays, WEEKDAYS_CN } from "../js/core.js";

const START = "2026-12-31";
const pad2 = (n) => String(n).padStart(2, "0");
const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const dateFor = (day) => addDays(START, day - 1);
const weekday = (date) => WEEKDAYS_CN[new Date(`${date}T00:00:00Z`).getUTCDay()];

function materialFor(task) {
  switch (task.type) {
    case "words": return "App 全量词库 5,125（ECDICT）+ 写作短语";
    case "listening": return "App 原创听力仿真题（l1–l8）";
    case "reading": return "App 原创阅读仿真题（r1–r4）";
    case "writing": return "App 原创写作题（可交 AI 批改）";
    case "speaking": return task.ref?.startsWith("s2") && Number(task.ref.slice(1)) >= 25
      ? "App 全真口语模考（Part 1–3）"
      : "App 原创口语题 + 可行时接实时语音对练";
    case "article": return "App 方法卡 / 思路";
    case "booking": return "IDP 官网（可选）";
    case "paper": return task.ref?.startsWith("p-bc-")
      ? "BC 官方免费阅读练习"
      : "剑桥 21 Passage 精析（纸质书）";
    case "mock": return task.ref?.startsWith("m21-")
      ? "剑桥雅思 21 Test（纸质书）听+读+写 + App 全真口语"
      : "剑桥雅思 20 Test 1（纸质书）听+读+写 + App 全真口语";
    default: return "";
  }
}

const headers = ["Day", "日期", "周", "阶段", "当天主题", "核心任务（分钟）", "对应资料", "合计分钟", "考核"];
const rows = PLAN.map((d) => {
  const date = dateFor(d.day);
  const tasks = d.tasks.map((t) => `${t.title}（${t.minutes}）`).join("；");
  const materials = [...new Set(d.tasks.map(materialFor).filter(Boolean))].join("；");
  return [
    `Day ${d.day}`,
    `${date} ${weekday(date)}`,
    `W${d.week}`,
    `${d.phase} · ${PHASES.find((p) => p.id === d.phase)?.name || ""}`,
    d.title,
    tasks,
    materials,
    String(d.totalMinutes),
    d.mock ? "★ 全真考核" : ""
  ];
});

const csv = "\ufeff" + [headers, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n";
fs.writeFileSync(new URL("../docs/90天计划总表.csv", import.meta.url), csv);

const md = [];
md.push("# 雅思神仙 · 90 天完整学习计划表");
md.push("");
md.push(`- 计划开始：**${START}**；**2027-01-01 是 Day 2**。`);
md.push("- 目标考试：**2027-04-03（周六，IDP 成都武侯）**；90 天计划到 **2027-03-30**，3/31–4/2 缓冲。");
md.push("- 实考目标 **7.5**，训练按 **8.0**。");
md.push("- 第 1 个月只学习；全真考核：**Day 31 / 45 / 59 / 73 / 87**，分别落在 **1/30、2/13、2/27、3/13、3/27（周六）**。");
md.push("- 每天都有 57 个新词 + 1 个写作短语（全量模式）；需要时可在设置切回核心 240。");
md.push("");
md.push("## 资料说明");
md.push("");
md.push("- **App 原创**：听力 l1–l8、阅读 r1–r4、写作 t1–t5 / w2–w16、口语 s1–s24；口语题可点‘直接和小蝶老师练这道题’用 Qwen 实时语音对话。");
md.push("- **全真考核**：剑桥雅思 21 Test 1–4（Day 31/45/59/73）+ 剑桥雅思 20 Test 1（Day 87）；App 只提供计时、题目提示和记分，题目本身用纸质书。Day 31/45/59/73/87 另配全真口语模考 s25–s29。");
md.push("- **阅读精析/BC 免费练习**：p-bc 为 BC 官方免费 Academic 练习；p21 为剑桥 21 对应 Passage 精析。");
md.push("- **方法论**：App 内方法卡；**报名**：IDP 官网（可选）。");
md.push("");
md.push("| " + headers.join(" | ") + " |");
md.push("|" + headers.map(() => "---").join("|") + "|");
for (const row of rows) md.push("| " + row.map((v) => String(v).replace(/\|/g, "/")).join(" | ") + " |");
md.push("");
fs.writeFileSync(new URL("../docs/90天计划总表.md", import.meta.url), md.join("\n"));
console.log("wrote docs/90天计划总表.csv and docs/90天计划总表.md", rows.length, "rows");
