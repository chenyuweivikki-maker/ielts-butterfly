// 60-day IELTS 8.0 plan. Each day has concrete tasks drawn from js/content.
// Normal days: 50–65 minutes. Mock days: 80–110 minutes (put them on a freer day).
import { CONTENT } from "./content/index.js";

export const PHASES = [
  { id: 1, name: "找坐标", subtitle: "诊断与题型地图", from: 1, to: 7 },
  { id: 2, name: "补短板", subtitle: "听力与口语先成形", from: 8, to: 21 },
  { id: 3, name: "合起来", subtitle: "限时、Task 1 与 Part 2", from: 22, to: 35 },
  { id: 4, name: "上真题", subtitle: "每周一套，拆开吃透", from: 36, to: 49 },
  { id: 5, name: "收口", subtitle: "全真冲刺与考前收口", from: 50, to: 60 }
];

export const WEEKS = [
  { id: 1, title: "看清 8.0 的样子", focus: "摸底 + 题型地图", from: 1, to: 7 },
  { id: 2, title: "把输入变成输出", focus: "Part 1、T/F/NG、Task 2 骨架", from: 8, to: 14 },
  { id: 3, title: "Task 2 站稳，Part 2 讲满", focus: "全文写作 + 两分钟故事", from: 15, to: 21 },
  { id: 4, title: "限时与 Task 1", focus: "图表题 + Part 2 细节", from: 22, to: 28 },
  { id: 5, title: "真题节奏", focus: "每周模考 + 错因归纳", from: 29, to: 35 },
  { id: 6, title: "薄弱项回炉", focus: "把错得最多的题型重练", from: 36, to: 42 },
  { id: 7, title: "稳定在目标附近", focus: "高频话题 + 限时输出", from: 43, to: 49 },
  { id: 8, title: "全真冲刺", focus: "最后一套剑 21 + 另一套听力", from: 50, to: 56 },
  { id: 9, title: "考前收口", focus: "手感、节奏、睡眠", from: 57, to: 60 }
];

const article = (ref, min) => ({ type: "article", ref, minutes: min });
const listen = (ref, title, min, extra = {}) => ({ type: "listening", ref, title, minutes: min, ...extra });
const read = (ref, title, min, extra = {}) => ({ type: "reading", ref, title, minutes: min, ...extra });
const speak = (ref, title, min, extra = {}) => ({ type: "speaking", ref, title, minutes: min, ...extra });
const write = (ref, title, min, extra = {}) => ({ type: "writing", ref, title, minutes: min, ...extra });
const vocab = (ref, min, title = "语块闪卡") => ({ type: "vocab", ref, title, minutes: min });
const mock = (ref, min) => ({ type: "mock", ref, minutes: min });
const paper = (ref, min) => ({ type: "paper", ref, minutes: min });
const booking = (ref, min) => ({ type: "booking", ref, minutes: min, optional: true });

const days = [
  // ---------------- Week 1 · 找坐标 ----------------
  { day: 1, week: 1, phase: 1, title: "先看清 8.0，按自己的节奏开始", goal: "完成三项摸底校准起点；考位可以稍后再报，先把学习跑起来。", tip: "摸底不查词；口语先开口，录音留档。写作摸底放到明天。目标场是 IDP 2/17 14:00 成都武侯；2/16 没有 IDP 场次，计划结束后的 2/16 留作缓冲。报名任务不挡打卡。", tasks: [
    article("a1", 10),
    listen("l1", "摸底听力 · Part 1：摄影课报名", 15, { diagnostic: true }),
    read("r1", "摸底阅读 · T/F/NG：城市降温", 20, { diagnostic: true }),
    speak("s1", "摸底口语 · Work or study", 15, { diagnostic: true }),
    booking("b1", 15)
  ]},
  { day: 2, week: 1, phase: 1, title: "把写作底子摊开", goal: "40 分钟完成 Task 2 摸底，学会安排每天 60 分钟。", tip: "先写完整，不要在开头耗太久；之后 AI 反馈只挑一个最影响分数的问题改。", tasks: [
    { type: "writing", ref: "w1", title: "摸底写作 · Task 2：AI 会取代课堂吗", minutes: 40, mode: "full", diagnostic: true },
    article("a2", 10),
    vocab("v1", 10, "教育语块 · 第一次闪卡")
  ]},
  { day: 3, week: 1, phase: 1, title: "Part 1 是送分题，先拿下", goal: "掌握 Part 1 的预读与拼写，开始固定说 Part 1。", tip: "预读先判断答案类型；答案出现时先写，别回忆上一题。", tasks: [
    listen("l1", "听力 · Part 1 二刷：预读与拼写", 25),
    speak("s2", "口语 · Part 1：Hometown 三句法", 20),
    article("a3", 10),
    vocab("v2", 10, "科技语块 · 闪卡")
  ]},
  { day: 4, week: 1, phase: 1, title: "FALSE 和 NOT GIVEN 不是一回事", goal: "分清 T/F/NG 的判断边界，学会 Task 2 审题。", tip: "只依据原文判断，不用常识补空；绝对词是警报。", tasks: [
    read("r2", "阅读 · T/F/NG 专项：机器老师", 30),
    write("w2", "Task 2 审题 · 大学该免费吗", 25, { mode: "plan" }),
    article("a4", 10)
  ]},
  { day: 5, week: 1, phase: 1, title: "地图题先找方向", goal: "建立地图题的方向锚点，认识 Task 2 的五段骨架。", tip: "上北下南；听到 opposite / next to 手指跟着走。", tasks: [
    listen("l3", "听力 · Part 2 地图：社区花园", 25),
    speak("s3", "口语 · Part 1：Technology", 20),
    article("a5", 10),
    vocab("v3", 10, "环境语块 · 闪卡")
  ]},
  { day: 6, week: 1, phase: 1, title: "Task 1 先把 overview 写对", goal: "写出一句能概括全局的 overview，练习段落标题。", tip: "overview 只写最大趋势；标题题抓段落主线。", tasks: [
    read("r3", "阅读 · 段落标题：睡眠与记忆", 25),
    write("t1", "Task 1 线图：电力结构变化", 30),
    article("a6", 10)
  ]},
  { day: 7, week: 1, phase: 1, title: "真题日：剑桥 21 Test 1 听读", goal: "第一次全真听读，拿到听读基线。", tip: "听力只放一遍；阅读严格 60 分钟。接受分数，它只是起点。", mock: true, tasks: [
    mock("m21-1-lr", 110)
  ]},

  // ---------------- Week 2 · 把输入变成输出 ----------------
  { day: 8, week: 2, phase: 2, title: "复盘比刷新题值钱", goal: "把 Test 1 错题归类，继续练 Part 1 与语块。", tip: "错题写“错因”，不只写答案；同义替换成对抄。", tasks: [
    paper("p21-1-lr-review", 25),
    speak("s4", "口语 · Part 1：Food & cooking", 20),
    article("a10", 10),
    vocab("v1", 10, "教育语块 · 复习")
  ]},
  { day: 9, week: 2, phase: 2, title: "把原因和解法一一对上", goal: "练 Summary 定位，写 Task 2 的原因/方案提纲。", tip: "先列原因，再写对应方案；每段只做一个任务。", tasks: [
    read("r4", "阅读 · Summary + 句尾匹配：Repair Café", 30),
    write("w3", "Task 2 提纲 · 城市拥堵的因与解", 25, { mode: "plan" })
  ]},
  { day: 10, week: 2, phase: 2, title: "Part 2 的选择题听“评价”", goal: "听清 Part 2 的转折与评价，开始准备人物题。", tip: "听到 but / though 后的内容是答案；人物题准备一个具体事件。", tasks: [
    listen("l4", "听力 · Part 2 单选：博物馆导览", 25),
    speak("s7", "口语 · Part 2：一个影响你的人", 25),
    vocab("v4", 10, "健康语块 · 闪卡")
  ]},
  { day: 11, week: 2, phase: 2, title: "两张图之间，先找对比", goal: "用柱图练 overview 和比较，限时复习阅读。", tip: "数字要比较，不要罗列；precentage points 与 percent 分开。", tasks: [
    read("r1", "阅读 · 限时 20 分钟：城市降温（二刷）", 25),
    write("t2", "Task 1 柱图：买衣服的渠道", 30)
  ]},
  { day: 12, week: 2, phase: 2, title: "用故事撑满 2 分钟", goal: "把 Part 2 地点题讲成故事，练 Part 3 选择题。", tip: "Part 2 不背形容词：who / when / what / how；最后点题。", tasks: [
    listen("l5", "听力 · Part 3 单选：城市蜜蜂研究", 25),
    speak("s8", "口语 · Part 2：一个想再去的地方", 25),
    article("a8", 10)
  ]},
  { day: 13, week: 2, phase: 2, title: "第一次完整 Task 2", goal: "40 分钟写完整 Task 2，精析一篇阅读。", tip: "倒计时 35 分钟写作 + 5 分钟检查；先写 Task 2 的立场句。", tasks: [
    write("w4", "Task 2 全文 · 远程办公", 35),
    paper("p21-1-passage2", 25)
  ]},
  { day: 14, week: 2, phase: 2, title: "真题日：Test 1 写作 + 口语", goal: "按考试时间完成写作，做一次口语 Part 2/3 模拟。", tip: "严格计时；口语 Part 2 没讲完也继续，别停。", mock: true, tasks: [
    mock("m21-1-w", 65),
    speak("s9", "口语模考 · Part 2：物件", 20),
    speak("s17", "口语模考 · Part 3：科技与教育", 20)
  ]},

  // ---------------- Week 3 · Task 2 站稳，Part 2 讲满 ----------------
  { day: 15, week: 3, phase: 2, title: "把 AI 反馈变成修改清单", goal: "Test 1 写作复盘，听 Part 4 笔记填空。", tip: "只选一个最影响分数的问题；Part 4 听路标词。", tasks: [
    paper("p21-1-w-review", 20),
    listen("l7", "听力 · Part 4 笔记：城市农业", 25),
    vocab("v6", 10, "文化语块 · 闪卡")
  ]},
  { day: 16, week: 3, phase: 2, title: "饼图不要逐块念", goal: "练饼图 overview、判断专项与 Part 2 事件。", tip: "只挑最大、最小和变化最大；Part 2 讲起因—经过—结果。", tasks: [
    write("t3", "Task 1 饼图：家庭支出变化", 30),
    read("r2", "阅读 · T/F/NG 二刷：机器老师", 25)
  ]},
  { day: 17, week: 3, phase: 2, title: "Part 3 不能只给一个理由", goal: "练 Part 3 匹配，写一次 Task 2 完整主体段。", tip: "Part 3 观点 + 解释 + 例子/对比；听完整个评价再选。", tasks: [
    listen("l6", "听力 · Part 3 匹配：演讲反馈", 25),
    speak("s10", "口语 · Part 2：一次难忘的经历", 25),
    article("a9", 10)
  ]},
  { day: 18, week: 3, phase: 2, title: "原因和措施，别各说各的", goal: "写青少年犯罪 Task 2，复习 Summary。", tip: "措施必须对应原因；对 young offenders 要体现年龄特点。", tasks: [
    write("w5", "Task 2 全文 · 青少年犯罪", 35),
    read("r4", "阅读 · Summary 二刷：Repair Café", 25)
  ]},
  { day: 19, week: 3, phase: 2, title: "用细节让 Part 2 变具体", goal: "练 Part 4 笔记与解决问题类 Part 2。", tip: "用过去时讲清楚起因—经过—结果；加一个感官细节。", tasks: [
    listen("l8", "听力 · Part 4 笔记：睡眠与记忆", 25),
    speak("s11", "口语 · Part 2：一次解决问题", 25),
    vocab("v8", 10, "旅行语块 · 闪卡")
  ]},
  { day: 20, week: 3, phase: 2, title: "流程图只写阶段，不写细节", goal: "练流程图与被动语态，二刷段落标题。", tip: "一般现在时被动语态；合并相邻步骤。", tasks: [
    write("t4", "Task 1 流程：玻璃瓶回收", 30),
    read("r3", "阅读 · 段落标题二刷：睡眠", 25)
  ]},
  { day: 21, week: 3, phase: 2, title: "真题日：Test 2 听读", goal: "第二次全真，比较 Test 1 与 Test 2 的变化。", tip: "阅读先易后难；听力不要在 Part 1 卡住。", mock: true, tasks: [
    mock("m21-2-lr", 110)
  ]},

  // ---------------- Week 4 · 限时与 Task 1 ----------------
  { day: 22, week: 4, phase: 3, title: "把错题变成规律", goal: "复盘 Test 2，练 Part 1 快问快答。", tip: "统计错因，不只记分数；Part 1 每题 2–3 句。", tasks: [
    paper("p21-2-lr-review", 25),
    speak("s5", "口语 · Part 1：Free time 快问快答", 20),
    vocab("v2", 10, "科技语块 · 复习")
  ]},
  { day: 23, week: 4, phase: 3, title: "医美题的“为什么”和“好不好”", goal: "练原因+评价 Task 2 提纲，精析阅读。", tip: "评价要明确 positive 或 negative；原因至少两条。", tasks: [
    write("w6", "Task 2 提纲 · 医美为什么流行", 25, { mode: "plan" }),
    paper("p21-2-passage1", 30)
  ]},
  { day: 24, week: 4, phase: 3, title: "地图题的变化动词", goal: "写城镇变化地图，二刷 Part 1 表格。", tip: "be replaced by / be converted into；位置关系要说清。", tasks: [
    write("t5", "Task 1 地图：小镇中心 20 年变化", 30),
    listen("l2", "听力 · Part 1 表格：健身房会员", 25)
  ]},
  { day: 25, week: 4, phase: 3, title: "计划题要有时间线", goal: "二刷地图题，准备未来计划类 Part 2。", tip: "Part 2 写 when / what / obstacle；地图题手指跟着方向走。", tasks: [
    listen("l3", "听力 · Part 2 地图二刷：社区花园", 25),
    speak("s12", "口语 · Part 2：未来计划", 25),
    vocab("v3", 10, "环境语块 · 复习")
  ]},
  { day: 26, week: 4, phase: 3, title: "体育赞助到底影响了什么", goal: "写 Task 2 全文，精析 Test 2 Passage 2。", tip: "焦点是 affects sports，不是广告对消费者好不好。", tasks: [
    write("w7", "Task 2 全文 · 体育赞助", 35),
    paper("p21-2-passage2", 25)
  ]},
  { day: 27, week: 4, phase: 3, title: "表格题先抓“之最”", goal: "写大学专业表格，二刷 Part 2 单选。", tip: "表格题写最大、最小、唯一变化；数字要比较。", tasks: [
    write("t6", "Task 1 表格：大学专业人数", 30),
    listen("l4", "听力 · Part 2 单选二刷：博物馆", 25)
  ]},
  { day: 28, week: 4, phase: 3, title: "真题日：Test 2 写作 + 口语", goal: "第二次 W+S 模考，检验写作时间分配。", tip: "Task 2 留 4 分钟检查主谓一致和时态。", mock: true, tasks: [
    mock("m21-2-w", 65),
    speak("s13", "口语模考 · Part 2：科技物件", 20),
    speak("s18", "口语模考 · Part 3：工作与休闲", 20)
  ]},

  // ---------------- Week 5 · 真题节奏 ----------------
  { day: 29, week: 5, phase: 3, title: "分数不是终点，错因才是", goal: "复盘 Test 2 写作，二刷 Part 3。", tip: "让步句能让论证更稳：Admittedly..., but...。", tasks: [
    paper("p21-2-w-review", 20),
    speak("s18", "口语 · Part 3 二刷：工作与休闲", 25),
    vocab("v4", 10, "健康语块 · 复习")
  ]},
  { day: 30, week: 5, phase: 3, title: "广告题的“度”", goal: "写 Task 2 全文，精析 Test 2 Passage 3。", tip: "用 to what extent 回应；广告既制造欲望，也提供信息。", tasks: [
    write("w8", "Task 2 全文 · 广告让人买不需要的东西", 35),
    paper("p21-2-passage3", 25)
  ]},
  { day: 31, week: 5, phase: 3, title: "网络时代的口语题", goal: "二刷 Part 3 单选，讲一次最近的变化。", tip: "Part 2 用 before/after 对比；单选注意评价词。", tasks: [
    listen("l5", "听力 · Part 3 单选二刷：城市蜜蜂", 25),
    speak("s14", "口语 · Part 2：最近的一个改变", 25),
    vocab("v5", 10, "工作语块 · 复习")
  ]},
  { day: 32, week: 5, phase: 3, title: "线图不要写成流水账", goal: "写休闲花费线图，做官方免费阅读。", tip: "三项活动比较着写；只选关键数字。", tasks: [
    write("t7", "Task 1 线图：休闲花费", 30),
    paper("p-bc-reading-1", 25)
  ]},
  { day: 33, week: 5, phase: 3, title: "旅游题要落到当地人", goal: "写旅游 Task 2 全文，固定 Part 1 旅行题。", tip: "限定 local communities；讨论收益如何分配。", tasks: [
    write("w9", "Task 2 全文 · 国际旅游对当地社区", 35),
    speak("s6", "口语 · Part 1：Travel", 25)
  ]},
  { day: 34, week: 5, phase: 3, title: "口语要用“小故事”", goal: "练 Part 2 书籍题，做官方阅读限时训练。", tip: "一个观点 + 它如何改变你；不要复述整本书。", tasks: [
    speak("s15", "口语 · Part 2：一本影响你的书", 25),
    paper("p-bc-reading-2", 30)
  ]},
  { day: 35, week: 5, phase: 3, title: "真题日：Test 3 听读", goal: "第三次全真，目标听力 ≥30、阅读 ≥32。", tip: "阅读先把定位快的题拿到；Heading 留到最后。", mock: true, tasks: [
    mock("m21-3-lr", 110)
  ]},

  // ---------------- Week 6 · 薄弱项回炉 ----------------
  { day: 36, week: 6, phase: 4, title: "Test 3 复盘：把短处钉住", goal: "复盘听读，二刷 Part 4。", tip: "把 3 个最常出现的错因写进错题本。", tasks: [
    paper("p21-3-lr-review", 25),
    listen("l8", "听力 · Part 4 二刷：睡眠与记忆", 25),
    vocab("v6", 10, "文化语块 · 复习")
  ]},
  { day: 37, week: 6, phase: 4, title: "流程图的时态要统一", goal: "写速溶咖啡流程图，精析 Test 3 Passage 1。", tip: "一般现在时被动语态；合并相邻步骤。", tasks: [
    write("t8", "Task 1 流程：速溶咖啡", 30),
    paper("p21-3-passage1", 25)
  ]},
  { day: 38, week: 6, phase: 4, title: "技能题要讲“怎么学”", goal: "练 Part 2 技能题，二刷 Part 3 匹配。", tip: "讲学习路径和最大障碍；匹配题听完整评价。", tasks: [
    speak("s16", "口语 · Part 2：想学的一项技能", 25),
    listen("l6", "听力 · Part 3 匹配二刷：演讲反馈", 25),
    vocab("v7", 10, "犯罪语块 · 闪卡")
  ]},
  { day: 39, week: 6, phase: 4, title: "政策题：先给替代方案", goal: "写交通政策 Task 2，精析 Passage 2。", tip: "先有可靠替代，再提高开车成本；否则会惩罚无选择的人。", tasks: [
    write("w11", "Task 2 全文 · 提高开车成本还是改善公交", 35),
    paper("p21-3-passage2", 25)
  ]},
  { day: 40, week: 6, phase: 4, title: "媒体题的中立表达", goal: "二刷 Part 4，练 Part 3 媒体与广告。", tip: "用 Some people argue... others... 保持客观；举例要具体。", tasks: [
    listen("l7", "听力 · Part 4 二刷：城市农业", 25),
    speak("s20", "口语 · Part 3：Media & advertising", 25),
    vocab("v8", 10, "旅行语块 · 复习")
  ]},
  { day: 41, week: 6, phase: 4, title: "回收率问的是“变化”", goal: "写四国回收率柱图，精析 Passage 3。", tip: "percentage points 不等于 percent；全部上升也要写差距。", tasks: [
    write("t9", "Task 1 柱图：四国回收率", 30),
    paper("p21-3-passage3", 25)
  ]},
  { day: 42, week: 6, phase: 4, title: "真题日：Test 3 写作 + 口语", goal: "第三次 W+S 模考，检验口语 Part 3 的展开。", tip: "写作前 2 分钟只审题，不急着写开头。", mock: true, tasks: [
    mock("m21-3-w", 65),
    speak("s15", "口语模考 · Part 2：书", 20),
    speak("s19", "口语模考 · Part 3：城市与环境", 20)
  ]},

  // ---------------- Week 7 · 稳定在目标附近 ----------------
  { day: 43, week: 7, phase: 4, title: "Part 1 要自然，不要背", goal: "复盘 Test 3 写作，Part 1 加速版。", tip: "Part 1 2–3 句就够；不要背整段。", tasks: [
    paper("p21-3-w-review", 20),
    speak("s5", "口语 · Part 1 加速版：Free time", 20),
    vocab("v1", 10, "教育语块 · 复习")
  ]},
  { day: 44, week: 7, phase: 4, title: "互联网题的因果链", goal: "写年轻人上网 Task 2，做官方阅读。", tip: "父母和学校都要写到；原因与措施对应。", tasks: [
    write("w12", "Task 2 全文 · 年轻人上网太多", 35),
    paper("p-bc-reading-3", 25)
  ]},
  { day: 45, week: 7, phase: 4, title: "Part 4 三刷 + 变化题重说", goal: "盲听 Part 4，重说变化类 Part 2。", tip: "盲听时只记关键词；变化题用 before/after。", tasks: [
    listen("l8", "听力 · Part 4 三刷：睡眠（盲听 + 跟读）", 25),
    speak("s14", "口语 · Part 2：最近的变化（换题重说）", 25),
    vocab("v2", 10, "科技语块 · 复习")
  ]},
  { day: 46, week: 7, phase: 4, title: "表格里的百分比不能相加", goal: "写成教教育表格，做官方阅读。", tip: "注意“可多选”的说明；不要算总参与率。", tasks: [
    write("t10", "Task 1 表格：成人教育参与率", 30),
    paper("p-bc-reading-4", 25)
  ]},
  { day: 47, week: 7, phase: 4, title: "教育目的不是二选一", goal: "写教育目的 Task 2，二刷听力 Part 3。", tip: "用“两者如何融合”推进，不要停在“都重要”。", tasks: [
    write("w13", "Task 2 全文 · 教育为了工作还是全人", 35),
    listen("l5", "听力 · Part 3 三刷：城市蜜蜂", 25)
  ]},
  { day: 48, week: 7, phase: 4, title: "全球化与文化", goal: "练 Part 3 文化题，做官方阅读。", tip: "从 exchange / adaptation / preservation 入手，少用大词。", tasks: [
    speak("s22", "口语 · Part 3：Globalisation & culture", 25),
    paper("p-bc-reading-5", 30)
  ]},
  { day: 49, week: 7, phase: 4, title: "真题日：Test 4 听读", goal: "最后一次用剑桥 21 测听读。", tip: "阅读目标 35 题左右；最后检查拼写。", mock: true, tasks: [
    mock("m21-4-lr", 110)
  ]},

  // ---------------- Week 8 · 全真冲刺 ----------------
  { day: 50, week: 8, phase: 5, title: "Test 4 复盘：找最弱一科", goal: "复盘 Test 4，Part 1 盲听。", tip: "把目标组合写下来，标出最接近和差距最大的科目。", tasks: [
    paper("p21-4-lr-review", 30),
    listen("l1", "听力 · Part 1 盲听跟读：摄影课", 15),
    vocab("v3", 10, "环境语块 · 复习")
  ]},
  { day: 51, week: 8, phase: 5, title: "更短工作周：别忽略雇主", goal: "写 Task 2 全文，练 Part 2 书籍题。", tip: "题目同时问 employees 和 employers；要写双方。", tasks: [
    write("w14", "Task 2 全文 · 更短的工作周", 35),
    speak("s15", "口语 · Part 2：书（换题重说）", 25)
  ]},
  { day: 52, week: 8, phase: 5, title: "健康题的结构性原因", goal: "三刷 Part 3 匹配，练健康类 Part 3。", tip: "环境与个人选择一起写；不要只讲自律。", tasks: [
    listen("l6", "听力 · Part 3 三刷：演讲反馈", 25),
    speak("s23", "口语 · Part 3：Health & modern life", 25),
    vocab("v4", 10, "健康语块 · 复习")
  ]},
  { day: 53, week: 8, phase: 5, title: "地图题：图书馆改造", goal: "写图书馆地图，做官方阅读。", tip: "先写功能变化，再写方位；注意入口和服务台是否保留。", tasks: [
    write("t11", "Task 1 地图：图书馆改造", 30),
    paper("p-bc-reading-6", 25)
  ]},
  { day: 54, week: 8, phase: 5, title: "经历题要“有画面”", goal: "重说事件题，三刷 Part 4。", tip: "加一个感官细节；Part 4 听同义替换。", tasks: [
    speak("s10", "口语 · Part 2：难忘经历（重说）", 25),
    listen("l7", "听力 · Part 4 三刷：城市农业", 25),
    vocab("v5", 10, "工作语块 · 复习")
  ]},
  { day: 55, week: 8, phase: 5, title: "生活技能题：给融合方案", goal: "写 Task 2 提纲，精析 Test 4 Passage 3。", tip: "不要写“学术无用”；提出跨学科嵌入的具体方式。", tasks: [
    write("w15", "Task 2 提纲 · 学校该教生活技能吗", 25, { mode: "plan" }),
    paper("p21-4-passage3", 30)
  ]},
  { day: 56, week: 8, phase: 5, title: "真题日：Test 4 写作 + 口语", goal: "最后一次剑桥 21 W+S 模考。", tip: "口语 Part 3 至少给两个理由；写作留 5 分钟检查。", mock: true, tasks: [
    mock("m21-4-w", 65),
    speak("s16", "口语模考 · Part 2：技能", 20),
    speak("s24", "口语模考 · Part 3：教育与职业", 20)
  ]},

  // ---------------- Week 9 · 收口 ----------------
  { day: 57, week: 9, phase: 5, title: "口语三连 + 阅读精析", goal: "连做 P1/P2/P3，保持 2 小时手感。", tip: "中间不休息；每题按考试节奏。", tasks: [
    speak("s6", "口语 · Part 1：Travel（模拟）", 15),
    speak("s11", "口语 · Part 2：解决问题（模拟）", 20),
    speak("s21", "口语 · Part 3：Crime & punishment", 20),
    paper("p21-4-passage2", 25)
  ]},
  { day: 58, week: 9, phase: 5, title: "剑桥 20 听力加练", goal: "换一套题测听力耐力。", tip: "保持节奏，不回头改；拼写检查留到最后。", mock: true, tasks: [
    mock("m20-1-l", 60)
  ]},
  { day: 59, week: 9, phase: 5, title: "终局模考：写作 + 口语", goal: "最终输出演练，当作正式考试。", tip: "手机静音；写作 35 分钟，口语三部分连做。", mock: true, tasks: [
    write("w16", "Task 2 全文 · 学校该教竞争还是合作", 35),
    speak("s12", "口语 · Part 2：未来计划（模拟）", 20),
    speak("s17", "口语 · Part 3：科技与教育", 20)
  ]},
  { day: 60, week: 9, phase: 5, title: "考前轻学：只做 5 件事", goal: "轻量热身，稳住节奏；把体力留给考试。", tip: "不刷新题；核对证件、路线、睡眠。今天的任务 40 分钟就够；考前缓冲日只回看错题。", tasks: [
    article("a11", 15),
    vocab("v6", 15, "高频语块 · 总复习"),
    speak("s1", "口语 · 轻量热身：Work or study", 10, { warmup: true })
  ]}
];

function resolveTitle(task) {
  const c = CONTENT;
  switch (task.type) {
    case "article": return c.articles[task.ref]?.title;
    case "listening": return c.listening[task.ref] ? `听力 · Part ${c.listening[task.ref].part}：${c.listening[task.ref].title}` : null;
    case "reading": return c.reading[task.ref]?.title;
    case "writing": return c.writing[task.ref]?.title;
    case "speaking": return c.speaking[task.ref]?.title;
    case "vocab": return c.vocab[task.ref]?.title;
    case "mock": return c.mocks[task.ref]?.title;
    case "paper": return c.papers[task.ref]?.title;
    case "booking": return c.booking[task.ref]?.title;
    default: return null;
  }
}

function validateAndFinalize() {
  if (days.length !== 60) throw new Error(`plan must have 60 days, got ${days.length}`);
  const seen = new Set();
  const out = days.map((d, index) => {
    if (d.day !== index + 1) throw new Error(`day numbering error at ${d.day}`);
    const tasks = d.tasks.map((t, i) => {
      if (!resolveTitle(t)) throw new Error(`Unknown ${t.type} ref "${t.ref}" on day ${d.day}`);
      // A full Task 2 should get the full 40 minutes, even if an earlier draft
      // of the plan allocated 35. Keep the timer and the displayed task time aligned.
      const isFullTask2 = t.type === "writing" && (t.mode || "full") === "full" && CONTENT.writing[t.ref]?.taskType === 2;
      const taskMinutes = isFullTask2 ? Math.max(40, t.minutes) : t.minutes;
      if (seen.has(`${t.type}:${t.ref}`)) {
        // Reuse is deliberate for spaced review; only duplicate IDs would be a bug.
      }
      seen.add(`${t.type}:${t.ref}`);
      const title = t.title || resolveTitle(t);
      return {
        ...t,
        id: `d${String(d.day).padStart(2, "0")}-${i + 1}`,
        day: d.day,
        title,
        minutes: taskMinutes,
        skill: skillOf(t.type),
        coins: Math.min(30, Math.max(8, Math.round(taskMinutes * 0.5)))
      };
    });
    return {
      ...d,
      tasks,
      totalMinutes: tasks.reduce((sum, t) => sum + t.minutes, 0),
      mock: Boolean(d.mock)
    };
  });
  return out;
}

export function skillOf(type) {
  switch (type) {
    case "listening": return "L";
    case "reading": return "R";
    case "writing": return "W";
    case "speaking": return "S";
    case "vocab": return "V";
    case "article": return "G";
    default: return "M";
  }
}

export const PLAN = validateAndFinalize();
export const PLAN_BY_DAY = new Map(PLAN.map((d) => [d.day, d]));
export const TASKS = PLAN.flatMap((d) => d.tasks);
export const TASKS_BY_ID = new Map(TASKS.map((t) => [t.id, t]));

const FOCUS_SKILLS = { L: "listening", R: "reading", W: "writing", S: "speaking" };
let focusSkillOrder = null;

// After placement, skill tasks inside a day keep their original slots but are
// reordered so the weakest skills come first among the skill practices.
// Method, vocabulary, booking and mock tasks stay in place.
export function setFocusSkillOrder(order) {
  if (!Array.isArray(order)) { focusSkillOrder = null; return; }
  const filtered = order.filter((skill) => Object.values(FOCUS_SKILLS).includes(skill));
  focusSkillOrder = filtered.length ? [...new Set(filtered)] : null;
}

export function getDay(day) {
  const base = PLAN_BY_DAY.get(Number(day));
  if (!base || !focusSkillOrder) return base;
  const slots = [];
  const ranked = [];
  base.tasks.forEach((task, index) => {
    if (FOCUS_SKILLS[task.skill]) {
      slots.push(index);
      ranked.push(task);
    }
  });
  if (ranked.length < 2) return base;
  const rank = (task) => {
    const index = focusSkillOrder.indexOf(FOCUS_SKILLS[task.skill]);
    return index === -1 ? 99 : index;
  };
  ranked.sort((a, b) => rank(a) - rank(b));
  const tasks = base.tasks.slice();
  slots.forEach((slot, index) => { tasks[slot] = ranked[index]; });
  return { ...base, tasks };
}

export function getTask(id) {
  return TASKS_BY_ID.get(id);
}

export function phaseOf(day) {
  return PHASES.find((p) => day >= p.from && day <= p.to);
}

export function weekOf(day) {
  return WEEKS.find((w) => day >= w.from && day <= w.to);
}
