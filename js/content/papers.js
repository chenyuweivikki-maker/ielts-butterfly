// Offline/paper practice tasks. They tell you exactly what to do with the book
// or with official free practice pages; no Cambridge questions are reproduced.
const BC_ACADEMIC = "https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic";

export const PAPERS = [
  {
    id: "p21-1-lr-review", title: "Test 1 听力阅读复盘", kicker: "只复盘，不刷新题", minutes: 25, link: "",
    steps: [
      "先看成绩：听力 ___ / 40，阅读 ___ / 40，把换算出的分数记下来。",
      "听力：把做错的题重新听一遍，写下你当时听到的内容 vs 正确答案，标出错因（拼写 / 同义替换 / 转折 / 走神）。",
      "阅读：每道错题回到原文，标出答案句；写出错误选项属于哪种陷阱（偷换范围 / 相反 / 无中生有）。",
      "从 Test 1 里抄 5 组同义替换，第二天早读时读出来。"
    ]
  },
  {
    id: "p21-1-passage2", title: "Test 1 Passage 2 精析", kicker: "阅读精读 25 分钟", minutes: 25, link: "",
    steps: [
      "只重读 Passage 2，不再做题；用 5 分钟划出每段主题句。",
      "找 5 组题目–原文同义替换，写在本子上。",
      "挑 2 个错题，解释错误选项为什么错，而不只是知道正确答案。",
      "摘 6 个可迁移到写作的搭配（名词+动词/形容词+名词）。"
    ]
  },
  {
    id: "p21-1-w-review", title: "Test 1 写作复盘", kicker: "把分数变成修改动作", minutes: 20, link: "",
    steps: [
      "对照 Task 1 的 overview、Task 2 的立场句，检查是否每个任务都完整回答。",
      "把两篇作文里最影响理解的一个问题圈出来（不是所有错误）。",
      "只重写一个主体段，要求主题句清楚、有一个具体例子、没有重复词。",
      "在 App 里记录下次要改的唯一重点。"
    ]
  },
  {
    id: "p21-2-lr-review", title: "Test 2 听力阅读复盘", kicker: "复盘 + 同义替换", minutes: 25, link: "",
    steps: [
      "记录 L/R 分数，和 Test 1 对比：哪一科涨了，哪一科掉了？",
      "听力错题：选 3 道做逐句听写，重点听数字、转折和同义替换。",
      "阅读错题：统计错因，定位与原文，并写出错误选项的陷阱类型。",
      "把这次最意外的 2 个错题分享给 AI 老师，让它帮你找规律。"
    ]
  },
  {
    id: "p21-2-passage1", title: "Test 2 Passage 1 精析", kicker: "阅读精读 30 分钟", minutes: 30, link: "",
    steps: [
      "重读 Passage 1，用 3 句话总结全文（不看题目）。",
      "核对主旨是否与文章标题一致，找出作者态度。",
      "找出 5 个同义替换和 3 个长难句，做结构切分。",
      "摘录 6 个搭配。"
    ]
  },
  {
    id: "p21-2-passage2", title: "Test 2 Passage 2 精析", kicker: "阅读精读 25 分钟", minutes: 25, link: "",
    steps: [
      "限时 18 分钟重做 Passage 2 的题（如果记得答案，就只做定位与同义替换分析）。",
      "重点看段落匹配题：每段主旨是什么？",
      "抄 5 组同义替换，复习 2 个错题。"
    ]
  },
  {
    id: "p21-2-w-review", title: "Test 2 写作复盘", kicker: "结构与语法", minutes: 20, link: "",
    steps: [
      "重新读 Task 2 的题目，用一句话写出“题目在问什么”。",
      "检查你的每个主体段：主题句是否存在？例子是否支持主题句？",
      "圈出 3 个语法错误，改成正确句子，并写出规则（时态 / 主谓一致 / 从句）。",
      "重写 Task 2 的一个主体段。"
    ]
  },
  {
    id: "p21-2-passage3", title: "Test 2 Passage 3 精析", kicker: "最难题型复盘", minutes: 25, link: "",
    steps: [
      "Passage 3 通常是全卷最难的。先总结文章结构（问题—研究—结论 / 现象—解释—评价）。",
      "找出 2 个错误选项，写出它们的“偷换”方式。",
      "摘 5 个学术动词搭配（如 raise a question, provide evidence）。"
    ]
  },
  {
    id: "p21-3-lr-review", title: "Test 3 听力阅读复盘", kicker: "稳定在 30+", minutes: 25, link: "",
    steps: [
      "记录 L/R 分数；如果阅读低于 30，先看时间分配而不是继续刷新题。",
      "听力：3 道错题精听，写出同义替换。",
      "阅读：标出每道题在原文的段落，检查是否有“凭记忆选答案”。",
      "给最近两次模考做一个错因统计（拼写 / 定位 / 同义替换 / 时间）。"
    ]
  },
  {
    id: "p21-3-passage1", title: "Test 3 Passage 1 精析", kicker: "阅读精读 25 分钟", minutes: 25, link: "",
    steps: [
      "重读 Passage 1，划出每段主题句。",
      "整理 5 个同义替换；挑出 3 个长难句。",
      "把填空题的答案回填原文，检查词形和单复数。"
    ]
  },
  {
    id: "p21-3-passage2", title: "Test 3 Passage 2 精析", kicker: "阅读精读 25 分钟", minutes: 25, link: "",
    steps: [
      "不看题，用 2 分钟说清 Passage 2 的主要论点。",
      "找 5 组替换，分析 2 道错题为什么错。",
      "摘 5 个可以用于写作的搭配。"
    ]
  },
  {
    id: "p21-3-passage3", title: "Test 3 Passage 3 精析", kicker: "阅读精读 25 分钟", minutes: 25, link: "",
    steps: [
      "看文章结构，而不是逐字翻译。",
      "重点分析 3 道错题：答案在哪一段？为什么被排除？",
      "找 5 个作者表达态度/评价的形容词或副词。"
    ]
  },
  {
    id: "p21-3-w-review", title: "Test 3 写作复盘", kicker: "写出下一稿", minutes: 20, link: "",
    steps: [
      "给 Task 1 补一个清楚的 overview（即使原稿有，也重写一遍）。",
      "Task 2：用一句话写出立场；检查两个主体段是否各自只回答一个分论点。",
      "把原稿里 3 个最重复的词换成更准确的搭配。",
      "在 App 里选一个 task 重新提交，观察四项评分的变化。"
    ]
  },
  {
    id: "p21-4-passage2", title: "Test 4 Passage 2 精析", kicker: "阅读精读 25 分钟", minutes: 25, link: "",
    steps: [
      "重读 Passage 2，找出作者论证的两条主线。",
      "写出 5 组同义替换。",
      "挑 1 个错题，用 3 句话解释它为什么错。"
    ]
  },
  {
    id: "p21-4-passage3", title: "Test 4 Passage 3 精析", kicker: "阅读精读 30 分钟", minutes: 30, link: "",
    steps: [
      "最后一套的 Passage 3 值得慢读：总结段落功能与作者结论。",
      "整理 6 个同义替换、3 个长难句。",
      "把这次模考的阅读错因写进错题本，并标出“之后只改哪一个”。"
    ]
  },
  {
    id: "p21-4-lr-review", title: "Test 4 听力阅读复盘", kicker: "把 4 套的规律找出来", minutes: 30, link: "",
    steps: [
      "把剑桥 21 Test 1–4 的 L/R 分数排成一条线，看看趋势。",
      "统计 4 套里出现最多的 3 种听力错因和 3 种阅读错因。",
      "选最弱的一项，安排明天的 15 分钟加练。",
      "把目标组合（例如 R8.0 / L8.0 / W7.5 / S7.5）写在纸上，标出目前最接近和差距最大的科目。"
    ]
  },
  { id: "p-bc-reading-1", title: "官方免费阅读 1 篇", kicker: "British Council · Academic Reading", minutes: 25, link: BC_ACADEMIC, steps: ["打开 British Council 的 Academic 免费练习，选 1 篇 Reading。", "限时 20 分钟完成，再用 5 分钟对答案。", "记录错题数和错因（定位 / 同义替换 / 时间）。", "这一步的材料是官方免费练习题，不在 App 内复制。"] },
  { id: "p-bc-reading-2", title: "官方免费阅读 1 篇", kicker: "British Council · 限时训练", minutes: 30, link: BC_ACADEMIC, steps: ["从官方练习里选 1 篇新的 Reading。", "严格计时 20 分钟，剩下时间对答案并回原文。", "摘 5 组同义替换。", "把这次错因发到 AI 老师聊天里，让它帮你归纳。"] },
  { id: "p-bc-reading-3", title: "官方免费阅读 1 篇", kicker: "British Council · 题型专项", minutes: 25, link: BC_ACADEMIC, steps: ["选 1 篇包含 Matching / Summary 的 Reading。", "先看题干，再定位；不查词。", "对答案后，只精析 2 道错题。", "记录时间：20 分钟内完成。"] },
  { id: "p-bc-reading-4", title: "官方免费阅读 1 篇", kicker: "British Council · 速度训练", minutes: 25, link: BC_ACADEMIC, steps: ["选 1 篇新的 Academic Reading。", "目标：18 分钟内完成，至少 80% 正确。", "找 3 个错题的原文依据。", "记录错因。"] },
  { id: "p-bc-reading-5", title: "官方免费阅读 1 篇", kicker: "British Council · 限时 + 复盘", minutes: 30, link: BC_ACADEMIC, steps: ["选 1 篇较难的 Reading，限时 20 分钟。", "对答案后，用 10 分钟分析段落结构和题目陷阱。", "把最难的 1 道题讲给 AI 老师听（用文字）。"] },
  { id: "p-bc-reading-6", title: "官方免费阅读 1 篇", kicker: "British Council · 考前保持手感", minutes: 25, link: BC_ACADEMIC, steps: ["选 1 篇你之前没做过的 Reading。", "限时 20 分钟，剩下的时间只复盘错题。", "不要在这一天学新技巧；保持速度即可。"] }
];
