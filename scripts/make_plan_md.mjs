// Regenerate docs/90天学习计划.md from the same plan data the app uses.
import fs from 'node:fs';
import { PLAN, PHASES, WEEKS } from '../js/plan.js';
import { TARGET_COMBO, TARGET_OVERALL, TARGET_SUM, EXAM_GOAL_OVERALL, EXAM_DEFAULTS, addDays, formatMinutes, TYPE_META } from '../js/core.js';

const target = `听力 ${TARGET_COMBO.listening.toFixed(1)} / 阅读 ${TARGET_COMBO.reading.toFixed(1)} / 写作 ${TARGET_COMBO.writing.toFixed(1)} / 口语 ${TARGET_COMBO.speaking.toFixed(1)}`;
const out = [];
out.push('# 雅思神仙 · 90 天学习计划');
out.push('');
out.push(`> 实考目标：总分 ${EXAM_GOAL_OVERALL.toFixed(1)}；训练标准：总分 ${TARGET_OVERALL.toFixed(1)}。训练组合：${target}（合计 ${TARGET_SUM.toFixed(1)}）。`);
out.push('> 适用：专八 60、四六级 500+、发音尚可但很少开口、听力久未练、阅读写作相对强但久未系统学雅思。');
out.push('> 90 天训练按 8.0 标准：前 5 周主攻听说读，第 36 天起集中写作；第 1 个月只学习，第 31/45/59/73/87 天各一次剑桥真题全真考核（都排在周六）。每天单词 20 分钟，另加 20 分钟 8.0 双科加练。普通日约 70–85 分钟；全真考核日约 215 分钟。');
out.push('>');
out.push('> **开始前先定位**：在 App 先做 4 项定位测（听力 15 / 阅读 20 / 口语 15 / 写作 40 分钟）；四项完成前不进入计划。Day 1–2 的摸底任务就是这四项，完成定位会计入这两天的进度；定位后以四科实际摸底作为起点，App 会按最弱项重排每日技能练习顺序并标出「重点」；每天还有 57 个新词 + 1 个写作短语（全量 5,125 词）、两轮 8.0 加练（按最弱两科和分数档位生成）、一条做题攻略，以及机考流程与答卷入口；不影响核心任务和打卡。');
out.push('');
out.push('## 先说三句实话');
out.push('');
out.push('1. **实考目标是 7.5，训练按 8.0 走**：总分是四科平均后取最近 0.5。四科合计 31.0 才能达到总分 8.0；训练组合是听 8.0 / 读 8.0 / 写 7.5 / 说 7.5。');
out.push('2. **90 天，核心约 70–85 分钟 + 20 分钟加练**。前 5 周先把听说读拉起来，第 36 天起集中写作；第 1 个月不做整模考，第 31 天起每两周一次全真考核；每天 57 个新词 + 1 个写作短语（全量 5,125 词；设置可切核心 240）；8.0 加练按最弱两科轮换，时间不够时优先完成核心任务。');
out.push('3. **计划不能保证 8.0，也不能保证实考 7.5**，但可以把“每天该做什么”变清楚。每半个月用整套剑桥真题校准一次；如果连续两次听/读低于目标，减少刷新题，增加错因复盘。');
out.push('');
out.push('## 考试报名（成都 · 目标 2027 年 4 月 3 日 · IDP；实考 7.5 / 训练 8.0；报名可选）');
out.push('');
out.push('> 你从 **2026-12-31** 开始 90 天，**2027-01-01 是 Day 2**。90 天计划到 **2027-03-30**，**2027-03-31–04-02 留作缓冲**，目标考试日是 **2027-04-03（周六）**，IDP 成都武侯 A 类机考。按 12/31 起算，倒计时显示 93 天（90 天计划 + 3 天缓冲）；实考目标 7.5，训练按 8.0。');
out.push('> IDP 2027 年 4 月可报名日期较多；成都武侯的具体时段和余位尚未逐项核对，报名前以 IDP 系统实时显示为准。IDP 2027 年 4–6 月报名自 2026-12-11 起已开放。你还没报名也没关系，报名任务可选、不挡打卡；学习优先，计划可以顺延，考试目标日也会跟着调整。');
out.push('> IDP 官方报名截止规则：考试日前 4 日（含）24:00；按其官方示例（10/25 考试 → 10/20 24:00）折算，4/3 场最晚约 **2027-03-29 24:00**。以报名系统为准；选考位后通常需在 30 分钟内支付。');
out.push('> 4/3 是 90 天计划结束后的第一个周末；若 IDP 4/3 没位，先看 IDP 4/4、4/6、4/7 等日期；BC/NEEA 也可以作为备用，成都具体考点以系统为准。切到 BC 时把考试日和报名截止日一起改。');
out.push('');
out.push('- **IDP 成都武侯 A 类考位（已筛选）**：https://www.idpielts.cn/test-dates/?pro=510000&city=510100&kdId=73fc2b95-5621-6101-9186-b14d86f033e9&testType=22');
out.push('- **IDP 报名官网**：https://www.idpielts.cn/ ；**IDP 常见问题/截止规则**：https://www.idpielts.cn/common-questions/');
out.push('- **IDP 成都武侯机考中心**：https://ielts.org/test-centres/idp-ielts-china-chengdu-wuhou （成都市武侯区人民南路四段三号来福士广场 T2 塔 6 层）');
out.push('- **BC/NEEA 备用**：https://ielts.neea.edu.cn/ ；具体成都场次和报名截止以 NEEA 系统为准。BC/NEEA 成都常见考点：四川大学（望江校区）、电子科技大学、成都大学、西南财经大学（光华校区）。');
out.push('- **普通雅思 A 类机考报名费**：1,990 元（以官网实时为准）。BC 和 IDP 是两套报名入口，挑一个即可。');
out.push('- **第一天的报名任务（可选）**：想报时再打开 IDP 成都考位页 → 找 4/3（周六）场次，具体时段以系统为准 → 点「查看」→ 登录/注册 IDP → 填写信息并支付 → 保存确认邮件和报名号 → 回 App 的报名任务打勾。4/3 没位就试 IDP 4/4、4/6、4/7 等，或 BC/NEEA。');
out.push('');
out.push('## 书和材料（2027-01-01 核对）');
out.push('');
out.push('- **主用：Cambridge IELTS 21 Academic**（2026 年 7 月出版，4 套完整真题）。Day 31/45/59/73 使用 Test 1–4 做全真考核（听+读+写）。');
out.push('- **加练：Cambridge IELTS 20 Academic**。Day 87 使用 Test 1 做最后一场全真考核；没有这本书就用剑桥 21 的重做或官方免费练习。');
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
    out.push(`**核心时长**：${formatMinutes(day.totalMinutes)}（另加约 20 分钟 8.0 双科加练）`);
    out.push('');
    for (const task of day.tasks) {
      const label = TYPE_META[task.type]?.label || task.type;
      out.push(`- [ ] ${task.minutes} 分钟 · ${label}：${task.title}${task.diagnostic ? '（摸底）' : ''}`);
    }
    out.push('');
    out.push(`**小蝶提醒**：${day.tip}`);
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
out.push('## 每天 60 分钟核心的最小版本');
out.push('');
out.push('- 20 分钟：当天最弱的一科（通常是听力或口语）。');
out.push('- 20 分钟：写作或阅读限时输出。');
out.push('- 20 分钟：每日单词（全量模式 57 个新词 + 1 个写作短语，加到期复习；设置可切核心 240）。');
out.push('- 10 分钟：错题回看/回听 + 写一句明天要改的点。');
out.push('');
fs.writeFileSync(new URL('../docs/90天学习计划.md', import.meta.url), out.join('\n'));
console.log('wrote docs/90天学习计划.md', out.length, 'lines');
