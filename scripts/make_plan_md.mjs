// Regenerate docs/60天学习计划.md from the same plan data the app uses.
import fs from 'node:fs';
import { PLAN, PHASES, WEEKS } from '../js/plan.js';
import { TARGET_COMBO, formatMinutes, TYPE_META } from '../js/core.js';

const target = `听力 ${TARGET_COMBO.listening.toFixed(1)} / 阅读 ${TARGET_COMBO.reading.toFixed(1)} / 写作 ${TARGET_COMBO.writing.toFixed(1)} / 口语 ${TARGET_COMBO.speaking.toFixed(1)}`;
const out = [];
out.push('# 鲸跃 7.5 · 60 天学习计划');
out.push('');
out.push(`> 目标：雅思总分 7.5。建议目标组合：${target}（合计 29.5）。`);
out.push('> 适用：专八 60、四六级 500+、发音尚可但很少开口、听力久未练、阅读写作相对强但久未系统学雅思。');
out.push('> 每日约 55–65 分钟；个别长练日 70–80 分钟；真题日约 90–110 分钟。');
out.push('');
out.push('## 先说三句实话');
out.push('');
out.push('1. **7.5 不是“四科都 7.5”**：总分是四科平均后取最近 0.5。四科合计 29.0 是擦线，建议按 29.5 准备。');
out.push('2. **1 小时/天是底线，不是舒适区**。按你的起点，60 天到 7.5 需要把听力和口语真正练起来；如果某天能多给 15–20 分钟，优先加在当天最弱的一科。');
out.push('3. **计划不能保证 7.5**，但可以把“每天该做什么”变清楚。每两周用真题校准一次；如果连续两次听/读低于目标，减少刷新题，增加错因复盘。');
out.push('');
out.push('## 书和材料（2026-12-15 核对）');
out.push('');
out.push('- **主用：Cambridge IELTS 21 Academic**（2026 年 7 月出版，4 套完整真题）。计划第 7/14/21/28/35/42/49/56 天使用 Test 1–4。');
out.push('- **加练：Cambridge IELTS 20 Academic**。第 58 天使用 Test 1 听力；没有这本书就换剑桥 21 的听力重做或官方免费练习。');
out.push('- **英国文化协会官方免费练习**：https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic');
out.push('- **IELTS 官方样题**：https://ielts.org/take-a-test/preparation-resources/sample-test-questions');
out.push('- **IELTS 四项评分标准**：https://takeielts.britishcouncil.org/results/how-is-ielts-assessed');
out.push('- **剑桥 21 出版信息**：https://www.cambridge.org/ga/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-21-practice-tests');
out.push('- App 内的听力、阅读、写作、口语是**原创仿真题**，用于每天直接练；不是考场原题，也不替代剑桥真题。');
out.push('');
out.push('## 真题日');
out.push('');
out.push('| 天 | 内容 | 建议时长 |');
out.push('|---|---|---|');
for (const d of PLAN.filter((day) => day.mock)) {
  out.push(`| Day ${d.day} | ${d.title.replace(/\|/g, '/')} | ${d.totalMinutes} 分钟 |`);
}
out.push('');
out.push('## 怎么用这套计划');
out.push('');
out.push('- 每天按 App 的「今日任务」顺序做；完成全部任务后自动打卡，领金币和连续天数奖励。');
out.push('- 模考日建议放在周末，或拆成两天。听力只放一遍；阅读严格计时。');
out.push('- 做完真题要填分数和错因；写作/口语把文本交给 AI 老师，按四项标准批改。');
out.push('- 每天至少留 5 分钟回听、回看错题。错的题不总结，刷新题只是换一种方式浪费时间。');
out.push('- 漏掉一天不用补一整天；先补最关键的一项，再继续当天计划。连续天数可以用金币换补签卡接回来。');
out.push('');
out.push('## 阶段地图');
out.push('');
out.push('| 阶段 | 天数 | 主题 | 主要任务 |');
out.push('|---|---|---|---|');
for (const p of PHASES) {
  const week = WEEKS.filter((w) => w.from >= p.from && w.to <= p.to).map((w) => w.title).join(' / ');
  out.push(`| ${p.id} · ${p.name} | Day ${p.from}–${p.to} | ${p.subtitle} | ${week} |`);
}
out.push('');
out.push('## 每日安排');
out.push('');
for (const week of WEEKS) {
  out.push(`### Week ${week.id} · ${week.title}`);
  out.push('');
  out.push(`> ${week.focus}`);
  out.push('');
  for (const day of PLAN.filter((d) => d.day >= week.from && d.day <= week.to)) {
    out.push(`#### Day ${day.day} · ${day.title}${day.mock ? ' · 真题日' : ''}`);
    out.push('');
    out.push(`**目标**：${day.goal}`);
    out.push('');
    out.push(`**总时长**：${formatMinutes(day.totalMinutes)}`);
    out.push('');
    for (const task of day.tasks) {
      const label = TYPE_META[task.type]?.label || task.type;
      out.push(`- [ ] ${task.minutes} 分钟 · ${label}：${task.title}${task.diagnostic ? '（摸底）' : ''}`);
    }
    out.push('');
    out.push(`**小鲸提醒**：${day.tip}`);
    out.push('');
  }
}
out.push('## 复盘与打分');
out.push('');
out.push('- 能力估分不是官方成绩：听力阅读用摸底/模考，写作口语用最近两次评分；没有记录时使用你的背景预设。');
out.push('- 写作四项：TR/TA、CC、LR、GRA；口语四项：FC、LR、GRA、Pronunciation。');
out.push('- 口语发音项无法仅凭转写准确判断；AI 会保守估计并提醒你回听录音。');
out.push('- 目标组合只是参考。若写作/口语长期停在 6.5，就需要用听力或阅读的 8.0+ 来补足总分。');
out.push('');
out.push('## 每天 60 分钟的最小版本');
out.push('');
out.push('- 20 分钟：当天最弱的一科（通常是听力或口语）。');
out.push('- 20 分钟：写作或阅读限时输出。');
out.push('- 10 分钟：语块闪卡。');
out.push('- 10 分钟：错题回看/回听 + 写一句明天要改的点。');
out.push('');
fs.writeFileSync(new URL('../docs/60天学习计划.md', import.meta.url), out.join('\n'));
console.log('wrote docs/60天学习计划.md', out.length, 'lines');
