// 90-day IELTS plan, trained at 8.0 difficulty with a 7.5 exam goal. Each day has concrete tasks drawn from js/content.
// Normal days: 50–65 minutes. Mock days: 80–110 minutes (put them on a freer day).
import { CONTENT } from "./content/index.js";

export const PHASES = [
  { id: 1, name: "听说读打底", subtitle: "先让听、说、读跑起来", from: 1, to: 7 },
  { id: 2, name: "听说读提速", subtitle: "听力口语成形，阅读跟上", from: 8, to: 21 },
  { id: 3, name: "听说读收口", subtitle: "第 31 天第一次全真考核", from: 22, to: 35 },
  { id: 4, name: "写作集中", subtitle: "Task 1 + Task 2 连续写", from: 36, to: 55 },
  { id: 5, name: "全科强化", subtitle: "双周考核 + 查漏补缺", from: 56, to: 75 },
  { id: 6, name: "冲刺收口", subtitle: "最后两次全真考核与轻量收口", from: 76, to: 90 }
];

export const WEEKS = [
  { id: 1, title: "摸清起点，先把听说读跑起来", focus: "摸底 + 听说读入门", from: 1, to: 7 },
  { id: 2, title: "听说读第一轮", focus: "听力题型 + Part 1/2", from: 8, to: 14 },
  { id: 3, title: "听说读第二轮", focus: "Part 2/3 + 阅读定位", from: 15, to: 21 },
  { id: 4, title: "听说读第三轮", focus: "Part 3/4 + 阅读专项", from: 22, to: 28 },
  { id: 5, title: "听说读收口 + 第一次考核", focus: "盲听、限时、第 31 天全真考核", from: 29, to: 35 },
  { id: 6, title: "写作集中：Task 1 + Task 2 起步", focus: "5 种 Task 1 + 审题", from: 36, to: 42 },
  { id: 7, title: "Task 2 连续写", focus: "每天一篇，只改一个重点", from: 43, to: 49 },
  { id: 8, title: "Task 2 收尾 + 第二次考核", focus: "全文 + 第 45 天全真考核", from: 50, to: 56 },
  { id: 9, title: "全科强化：第三次考核", focus: "第 59 天全真考核 + 全科查漏", from: 57, to: 63 },
  { id: 10, title: "全科强化：写作 + 口语", focus: "每天一篇 + 每周口语模考", from: 64, to: 70 },
  { id: 11, title: "全科强化：第四次考核", focus: "第 73 天全真考核", from: 71, to: 77 },
  { id: 12, title: "冲刺：把错题变分数", focus: "全文重写 + 高频错因", from: 78, to: 84 },
  { id: 13, title: "最后 6 天 + 第五次考核", focus: "第 87 天终极考核", from: 85, to: 90 }
];

const article = (ref, min) => ({ type: "article", ref, minutes: min });
const listen = (ref, title, min, extra = {}) => ({ type: "listening", ref, title, minutes: min, ...extra });
const read = (ref, title, min, extra = {}) => ({ type: "reading", ref, title, minutes: min, ...extra });
const speak = (ref, title, min, extra = {}) => ({ type: "speaking", ref, title, minutes: min, ...extra });
const write = (ref, title, min, extra = {}) => ({ type: "writing", ref, title, minutes: min, ...extra });
const vocab = (ref, min, title = "语块闪卡") => ({ type: "vocab", ref, title, minutes: min });
const words = (min = 10, title = "雅思单词 · 快速过") => ({ type: "words", title, minutes: min });
const mock = (ref, min) => ({ type: "mock", ref, minutes: min });
const paper = (ref, min) => ({ type: "paper", ref, minutes: min });
const booking = (ref, min) => ({ type: "booking", ref, minutes: min, optional: true });

const days = [
  { day: 1, week: 1, phase: 1, title: "先摸清起点，按自己的节奏开始", goal: "完成听力、阅读、口语摸底；写作摸底放到明天。", tip: "摸底不查词，先做完；成绩只是坐标。", tasks: [
    words(20),
    listen("l1", "摸底听力 · Part 1：摄影课报名", 15, { diagnostic: true }),
    read("r1", "摸底阅读 · T/F/NG：城市降温", 20, { diagnostic: true }),
    speak("s1", "摸底口语 · Work or study", 15, { diagnostic: true }),
    booking("b1", 15)
  ]},
  { day: 2, week: 1, phase: 1, title: "写作摸底放到今天，之后先专攻听说读", goal: "40 分钟完成写作摸底；接下来 5 周先把听说读拉起来。", tip: "先写完整，之后写作会集中到 3 月前的最后 25 天。", tasks: [
    words(20),
    { type: "writing", ref: "w1", title: "摸底写作 · Task 2：AI 会取代课堂吗", minutes: 40, mode: "full", diagnostic: true },
    article("a1", 10)
  ]},
  { day: 3, week: 1, phase: 1, title: "Part 1 是送分题，先拿下", goal: "预读、拼写和固定三句法。", tip: "先判断答案类型；口语每题 2–3 句就够。", tasks: [
    words(20), listen("l1", "听力 · Part 1 二刷：预读与拼写", 20), speak("s2", "口语 · Part 1：Hometown", 20), article("a2", 10)
  ]},
  { day: 4, week: 1, phase: 1, title: "FALSE 和 NOT GIVEN 不是一回事", goal: "分清 T/F/NG，口语固定一个开场。", tip: "只依据原文，不用常识补空。", tasks: [
    words(20), read("r1", "阅读 · T/F/NG 二刷：城市降温", 25), speak("s3", "口语 · Part 1：Technology", 20)
  ]},
  { day: 5, week: 1, phase: 1, title: "地图题先找方向", goal: "地图题的方向锚点，Part 1 继续开口。", tip: "上北下南；听到 opposite / next to 手指跟着走。", tasks: [
    words(20), listen("l3", "听力 · Part 2 地图：社区花园", 25), speak("s4", "口语 · Part 1：Food & cooking", 20), article("a3", 10)
  ]},
  { day: 6, week: 1, phase: 1, title: "阅读先练定位，不急着刷量", goal: "T/F/NG 二刷，Part 1 放松说。", tip: "题干定位词先圈出来，再看原文。", tasks: [
    words(20), read("r2", "阅读 · T/F/NG 专项：机器老师", 25), speak("s5", "口语 · Part 1：Free time", 20)
  ]},
  { day: 7, week: 1, phase: 1, title: "第一次听读模考", goal: "第一次全真听读，拿到基线。", tip: "听力只放一遍；接受分数，它只是起点。", mock: true, tasks: [
    words(20), mock("m21-1-lr", 110)
  ]},

  { day: 8, week: 2, phase: 2, title: "复盘比刷新题值钱", goal: "把 Test 1 错题归类，口语继续。", tip: "错题写错因，不只写答案；同义替换成对抄。", tasks: [
    words(20), paper("p21-1-lr-review", 25), speak("s6", "口语 · Part 1：Travel", 20)
  ]},
  { day: 9, week: 2, phase: 2, title: "Part 2 人物题先开口", goal: "听 Part 1 表格，准备人物题。", tip: "人物题准备一个具体事件，不要背形容词。", tasks: [
    words(20), listen("l2", "听力 · Part 1 表格：健身房会员", 25), speak("s7", "口语 · Part 2：一个影响你的人", 25)
  ]},
  { day: 10, week: 2, phase: 2, title: "选择题听“评价”", goal: "练 Part 2 地点题，听选择题的评价词。", tip: "听到 but / though 后的内容才是答案。", tasks: [
    words(20), read("r2", "阅读 · T/F/NG 二刷：机器老师", 25), speak("s8", "口语 · Part 2：一个想再去的地方", 25)
  ]},
  { day: 11, week: 2, phase: 2, title: "博物馆导览：听转折", goal: "Part 2 单选，人物题再开口。", tip: "先听完整评价，再选。", tasks: [
    words(20), listen("l4", "听力 · Part 2 单选：博物馆导览", 25), speak("s9", "口语 · Part 2：物件", 25), article("a4", 10)
  ]},
  { day: 12, week: 2, phase: 2, title: "Part 2 地点题讲成故事", goal: "地点题，阅读段落标题。", tip: "Part 2 用 who / when / what / how，最后点题。", tasks: [
    words(20), read("r3", "阅读 · 段落标题：睡眠与记忆", 25), speak("s10", "口语 · Part 2：难忘经历", 25)
  ]},
  { day: 13, week: 2, phase: 2, title: "Part 3 城市蜜蜂：听同义替换", goal: "Part 3 单选，问题解决题。", tip: "听到的不是原词，而是换了说法。", tasks: [
    words(20), listen("l5", "听力 · Part 3 单选：城市蜜蜂研究", 25), speak("s11", "口语 · Part 2：解决问题", 25)
  ]},
  { day: 14, week: 2, phase: 2, title: "第二次听读模考", goal: "比较 Test 1 和 Test 2。", tip: "阅读先易后难；听力不要卡在 Part 1。", mock: true, tasks: [
    words(20), mock("m21-2-lr", 110)
  ]},

  { day: 15, week: 3, phase: 2, title: "复盘：把错因写成规律", goal: "Test 2 复盘，Part 1 快问快答。", tip: "统计错因，不只记分数。", tasks: [
    words(20), paper("p21-2-lr-review", 25), speak("s12", "口语 · Part 1：未来计划", 25)
  ]},
  { day: 16, week: 3, phase: 2, title: "阅读 Summary 与句尾匹配", goal: "Summary 定位，Part 2 科技物件。", tip: "先看空格词性，再找原文替换。", tasks: [
    words(20), read("r4", "阅读 · Summary + 句尾匹配：Repair Café", 30), speak("s13", "口语 · Part 2：科技物件", 25), article("a5", 10)
  ]},
  { day: 17, week: 3, phase: 2, title: "Part 2 事件题：起因经过结果", goal: "Part 2 演讲反馈，事件题。", tip: "事件题讲清起因—经过—结果。", tasks: [
    words(20), listen("l6", "听力 · Part 3 匹配：演讲反馈", 25), speak("s14", "口语 · Part 2：最近的变化", 25)
  ]},
  { day: 18, week: 3, phase: 2, title: "阅读段落标题", goal: "段落标题，Part 2 书籍题。", tip: "标题题抓段落主线，不要被例子带走。", tasks: [
    words(20), read("r1", "阅读 · 段落标题：城市降温", 25), speak("s15", "口语 · Part 2：一本影响你的书", 25)
  ]},
  { day: 19, week: 3, phase: 2, title: "Part 4 城市农业", goal: "Part 4 笔记，Part 2 技能题。", tip: "Part 4 听路标词，只记关键词。", tasks: [
    words(20), listen("l7", "听力 · Part 4 笔记：城市农业", 25), speak("s16", "口语 · Part 2：想学的一项技能", 25)
  ]},
  { day: 20, week: 3, phase: 2, title: "Part 3 科技与教育", goal: "Part 4 二刷，Part 3 两面答。", tip: "Part 3 至少给两个理由，不要只答一边。", tasks: [
    words(20), read("r4", "阅读 · Summary 二刷：Repair Café", 25), speak("s17", "口语 · Part 3：科技与教育", 25)
  ]},
  { day: 21, week: 3, phase: 2, title: "第三次听读模考", goal: "目标听读 ≥30 / 32。", tip: "先拿定位快的题；Heading 留到最后。", mock: true, tasks: [
    words(20), mock("m21-3-lr", 110)
  ]},

  { day: 22, week: 4, phase: 3, title: "复盘：把短处钉住", goal: "Test 3 复盘，口语工作休闲。", tip: "把 3 个最常见的错因写进错题本。", tasks: [
    words(20), paper("p21-3-lr-review", 25), speak("s18", "口语 · Part 3：工作与休闲", 25)
  ]},
  { day: 23, week: 4, phase: 3, title: "Part 2 解决问题", goal: "Part 4 睡眠，解决问题题。", tip: "问题—原因—方案，别只背模板。", tasks: [
    words(20), listen("l8", "听力 · Part 4 笔记：睡眠与记忆", 25), speak("s19", "口语 · Part 3：城市与环境", 25), article("a6", 10)
  ]},
  { day: 24, week: 4, phase: 3, title: "阅读段落信息", goal: "阅读段落信息，Part 3 媒体广告。", tip: "段落信息题先看段落功能。", tasks: [
    words(20), read("r2", "阅读 · T/F/NG 专项：机器老师", 25), speak("s20", "口语 · Part 3：Media & advertising", 25)
  ]},
  { day: 25, week: 4, phase: 3, title: "Part 3 工作与休闲", goal: "Part 3 二刷，Part 3 犯罪惩罚。", tip: "Part 3 说两面，再给自己的立场。", tasks: [
    words(20), listen("l5", "听力 · Part 3 单选二刷：城市蜜蜂", 25), speak("s21", "口语 · Part 3：Crime & punishment", 25)
  ]},
  { day: 26, week: 4, phase: 3, title: "阅读：Repair Café", goal: "阅读二刷，Part 3 全球化。", tip: "标题和段落信息题先定位，再概括。", tasks: [
    words(20), read("r3", "阅读 · 段落标题二刷：睡眠", 25), speak("s22", "口语 · Part 3：Globalisation & culture", 25)
  ]},
  { day: 27, week: 4, phase: 3, title: "Part 2 科技物件", goal: "Part 3 匹配二刷，Part 3 健康。", tip: "匹配题听完整评价，别急着选。", tasks: [
    words(20), listen("l6", "听力 · Part 3 匹配二刷：演讲反馈", 25), speak("s23", "口语 · Part 3：Health & modern life", 25), article("a7", 10)
  ]},
  { day: 28, week: 4, phase: 3, title: "第四次听读模考", goal: "最后一次剑桥 21 听读。", tip: "阅读目标 35 题左右；最后检查拼写。", mock: true, tasks: [
    words(20), mock("m21-4-lr", 110)
  ]},

  { day: 29, week: 5, phase: 3, title: "复盘 + 口语旅行题", goal: "Test 4 复盘，口语教育职业。", tip: "标出最接近和差距最大的科目。", tasks: [
    words(20), paper("p21-4-lr-review", 25), speak("s24", "口语 · Part 3：教育与职业", 25)
  ]},
  { day: 30, week: 5, phase: 3, title: "Part 1 盲听跟读", goal: "听力 Part 1 盲听，阅读 Part 4 回顾。", tip: "盲听只记关键词；阅读回到定位句。", tasks: [
    words(20), listen("l7", "听力 · Part 4 二刷：城市农业", 25), read("r1", "阅读 · 限时 20 分钟：城市降温", 25)
  ]},
  { day: 31, week: 5, phase: 3, title: "阅读 Repair Café", goal: "Part 4 睡眠二刷，阅读 Summary。", tip: "做题前先看标题和第一段。", tasks: [
    words(20), listen("l8", "听力 · Part 4 二刷：睡眠与记忆", 25), read("r2", "阅读 · T/F/NG 二刷：机器老师", 25), article("a8", 10)
  ]},
  { day: 32, week: 5, phase: 3, title: "Part 1 快问快答", goal: "地图题二刷，Part 1 加速。", tip: "Part 1 每题 2–3 句，不要背整段。", tasks: [
    words(20), listen("l3", "听力 · Part 2 地图二刷：社区花园", 25), speak("s2", "口语 · Part 1：Hometown（加速）", 20)
  ]},
  { day: 33, week: 5, phase: 3, title: "Part 2 想再去的地方", goal: "Part 2 单选二刷，地点题重说。", tip: "地点题讲一个细节，不要只列形容词。", tasks: [
    words(20), listen("l4", "听力 · Part 2 单选二刷：博物馆", 25), speak("s3", "口语 · Part 1：Technology（加速）", 20), article("a9", 10)
  ]},
  { day: 34, week: 5, phase: 3, title: "听力加练：剑桥 20", goal: "换一套题测听力耐力。", tip: "保持节奏，不回头改。", mock: true, tasks: [
    words(20), mock("m20-1-l", 60)
  ]},
  { day: 35, week: 5, phase: 3, title: "听读收口：Part 1 + 阅读限时", goal: "Part 1 盲听，阅读限时。", tip: "考前最后一轮听读手感。", tasks: [
    words(20), listen("l1", "听力 · Part 1 盲听跟读：摄影课", 15), read("r4", "阅读 · 限时 20 分钟：Repair Café", 25), article("a10", 10)
  ]},

  { day: 36, week: 6, phase: 4, title: "写作阶段开始：Task 1 线图", goal: "从今天起写作优先，听说读只做复习。", tip: "先写 overview，再写趋势和关键数字。", tasks: [
    words(20), write("t1", "Task 1 线图：电力结构变化", 30), paper("p-bc-reading-1", 20)
  ]},
  { day: 37, week: 6, phase: 4, title: "Task 1 柱图：比较而不是罗列", goal: "柱图写作，听力 Part 1 复习。", tip: "数字要比较，不要逐条念。", tasks: [
    words(20), write("t2", "Task 1 柱图：买衣服的渠道", 30), listen("l2", "听力 · Part 1 表格复习：健身房", 20)
  ]},
  { day: 38, week: 6, phase: 4, title: "Task 1 饼图：抓最大最小", goal: "饼图写作，阅读 T/F/NG 复习。", tip: "只挑最大、最小和变化最大的。", tasks: [
    words(20), write("t3", "Task 1 饼图：家庭支出变化", 30), read("r2", "阅读 · T/F/NG 复习：机器老师", 20)
  ]},
  { day: 39, week: 6, phase: 4, title: "Task 1 流程：被动语态", goal: "流程图写作，Part 3 复习。", tip: "一般现在时被动语态；合并相邻步骤。", tasks: [
    words(20), write("t4", "Task 1 流程：玻璃瓶回收", 30), speak("s21", "口语 · Part 3 复习：犯罪与惩罚", 20)
  ]},
  { day: 40, week: 6, phase: 4, title: "Task 1 地图：变化动词", goal: "地图写作，阅读复习。", tip: "be replaced by / be converted into。", tasks: [
    words(20), write("t5", "Task 1 地图：小镇中心 20 年变化", 30), paper("p-bc-reading-2", 20)
  ]},
  { day: 41, week: 6, phase: 4, title: "Task 2 审题：大学该免费吗", goal: "审题，不写全文；听力 Part 1 复习。", tip: "看清题目问的是原因、影响还是评价。", tasks: [
    words(20), write("w2", "Task 2 审题 · 大学该免费吗", 25, { mode: "plan" }), listen("l1", "听力 · Part 1 复习：摄影课", 25)
  ]},
  { day: 42, week: 6, phase: 4, title: "Task 2 提纲：城市拥堵", goal: "列提纲，阅读 T/F/NG 复习。", tip: "每个主体段只做一个任务。", tasks: [
    words(20), write("w3", "Task 2 提纲 · 城市拥堵的因与解", 25, { mode: "plan" }), read("r1", "阅读 · 限时复习：城市降温", 25)
  ]},

  { day: 43, week: 7, phase: 4, title: "Task 2 全文：远程办公", goal: "40 分钟全文，口语复习。", tip: "倒计时 35 分钟写作 + 5 分钟检查。", tasks: [
    words(20), write("w4", "Task 2 全文 · 远程办公", 40), speak("s2", "口语 · Part 1 复习：Hometown", 15)
  ]},
  { day: 44, week: 7, phase: 4, title: "Task 2 全文：青少年犯罪", goal: "40 分钟全文，阅读复习。", tip: "措施要对应原因。", tasks: [
    words(20), write("w5", "Task 2 全文 · 青少年犯罪", 40), paper("p-bc-reading-3", 15)
  ]},
  { day: 45, week: 7, phase: 4, title: "Task 2 提纲：医美", goal: "列提纲，听力 Part 2 复习。", tip: "原因和评价分开写。", tasks: [
    words(20), write("w6", "Task 2 提纲 · 医美为什么流行", 25, { mode: "plan" }), listen("l3", "听力 · Part 2 复习：社区花园", 25)
  ]},
  { day: 46, week: 7, phase: 4, title: "Task 2 全文：体育赞助", goal: "40 分钟全文，阅读复习。", tip: "焦点是 affects sports，不是广告本身。", tasks: [
    words(20), write("w7", "Task 2 全文 · 体育赞助", 40), read("r2", "阅读 · T/F/NG 复习：机器老师", 15)
  ]},
  { day: 47, week: 7, phase: 4, title: "Task 2 全文：广告", goal: "40 分钟全文，口语复习。", tip: "用 to what extent 回应。", tasks: [
    words(20), write("w8", "Task 2 全文 · 广告让人买不需要的东西", 40), speak("s7", "口语 · Part 2 复习：影响你的人", 15)
  ]},
  { day: 48, week: 7, phase: 4, title: "Task 2 全文：国际旅游", goal: "40 分钟全文，阅读复习。", tip: "限定 local communities。", tasks: [
    words(20), write("w9", "Task 2 全文 · 国际旅游对当地社区", 40), paper("p21-1-passage2", 15)
  ]},
  { day: 49, week: 7, phase: 4, title: "Task 2 全文：小学外语", goal: "40 分钟全文，听力复习。", tip: "先说好处，再给限制条件。", tasks: [
    words(20), write("w10", "Task 2 全文 · 小学就开始学外语？", 40), listen("l4", "听力 · Part 2 复习：博物馆", 15)
  ]},

  { day: 50, week: 8, phase: 4, title: "Task 2 全文：开车成本与公交", goal: "40 分钟全文，阅读复习。", tip: "政策题先给替代方案。", tasks: [
    words(20), write("w11", "Task 2 全文 · 提高开车成本还是改善公交", 40), read("r3", "阅读 · 段落标题复习：睡眠", 15)
  ]},
  { day: 51, week: 8, phase: 4, title: "Task 2 全文：年轻人上网", goal: "40 分钟全文，口语复习。", tip: "父母和学校都要写到。", tasks: [
    words(20), write("w12", "Task 2 全文 · 年轻人上网太多", 40), speak("s10", "口语 · Part 2 复习：难忘经历", 15)
  ]},
  { day: 52, week: 8, phase: 4, title: "Task 2 全文：教育目的", goal: "40 分钟全文，阅读复习。", tip: "用“两者如何融合”推进。", tasks: [
    words(20), write("w13", "Task 2 全文 · 教育为了工作还是全人", 40), paper("p21-2-passage1", 15)
  ]},
  { day: 53, week: 8, phase: 4, title: "Task 2 全文：更短工作周", goal: "40 分钟全文，听力复习。", tip: "同时写 employees 和 employers。", tasks: [
    words(20), write("w14", "Task 2 全文 · 更短的工作周", 40), listen("l5", "听力 · Part 3 复习：城市蜜蜂", 15)
  ]},
  { day: 54, week: 8, phase: 4, title: "Task 2 提纲：生活技能", goal: "列提纲，阅读复习。", tip: "不要写“学术无用”，给融合方案。", tasks: [
    words(20), write("w15", "Task 2 提纲 · 学校该教生活技能吗", 25, { mode: "plan" }), read("r4", "阅读 · Summary 复习：Repair Café", 25)
  ]},
  { day: 55, week: 8, phase: 4, title: "Task 2 全文：竞争还是合作", goal: "40 分钟全文，阅读复习。", tip: "结尾给出平衡方案。", tasks: [
    words(20), write("w16", "Task 2 全文 · 学校该教竞争还是合作", 40), paper("p21-2-passage2", 15)
  ]},
  { day: 56, week: 8, phase: 5, title: "写作模考 1 + 口语", goal: "最后一次剑桥 21 写作模考。", tip: "严格计时，写作留 5 分钟检查。", mock: true, tasks: [
    words(20), mock("m21-1-w", 65), speak("s17", "口语 · Part 3 复习：科技与教育", 20)
  ]},

  { day: 57, week: 9, phase: 5, title: "写作模考 2 + 口语", goal: "第二次写作模考。", tip: "先写 Task 2，再写 Task 1。", mock: true, tasks: [
    words(20), mock("m21-2-w", 65), speak("s18", "口语 · Part 3 复习：工作与休闲", 20)
  ]},
  { day: 58, week: 9, phase: 5, title: "写作模考 3 + 口语", goal: "第三次写作模考。", tip: "写前 2 分钟只审题。", mock: true, tasks: [
    words(20), mock("m21-3-w", 65), speak("s19", "口语 · Part 3 复习：城市与环境", 20)
  ]},
  { day: 59, week: 9, phase: 5, title: "写作模考 4 + 口语", goal: "最后一次写作模考。", tip: "手机静音，按考试节奏。", mock: true, tasks: [
    words(20), mock("m21-4-w", 65), speak("s20", "口语 · Part 3 复习：媒体与广告", 20)
  ]},
  { day: 60, week: 9, phase: 5, title: "考前轻学：只做 3 件事", goal: "轻量热身，把体力留给考试。", tip: "不刷新题；核对证件、路线、睡眠。", tasks: [
    words(20), article("a11", 15), speak("s1", "口语 · 轻量热身：Work or study", 10)
  ]}
];



// ---- 90-day extension ----------------------------------------------------
// The first 30 days are study-only: no Cambridge mock is scheduled before
// Day 31. From Day 31 onward there are five Sunday full checkpoints.
const revisedDays = [
  { day: 7, week: 1, phase: 1, title: "听力表格 + 阅读定位 + 口语旅行", goal: "把 Part 1 表格、T/F/NG 和旅行题连起来，不急着模考。", tip: "第一周只学方法；把错因写清楚，比早模考更有用。", tasks: [
    words(20), listen("l2", "听力 · Part 1 表格：健身房会员", 25), read("r2", "阅读 · T/F/NG 专项：机器老师", 25), speak("s6", "口语 · Part 1：Travel", 20)
  ]},
  { day: 14, week: 2, phase: 2, title: "听力 Part 3 + 阅读标题 + 口语 Part 2 地点", goal: "用 Part 3 单选、段落标题和地点题继续提速。", tip: "听到 but / though 后的评价再选；标题题抓段落主线。", tasks: [
    words(20), listen("l5", "听力 · Part 3 单选：城市蜜蜂研究", 25), read("r3", "阅读 · 段落标题：睡眠与记忆", 25), speak("s8", "口语 · Part 2：一个想再去的地方", 25)
  ]},
  { day: 21, week: 3, phase: 2, title: "Part 3 匹配 + 阅读 Summary + 口语 Part 2 书籍", goal: "把匹配题、Summary 和书籍题连起来。", tip: "Summary 先看词性；Part 2 讲一条完整故事线。", tasks: [
    words(20), listen("l6", "听力 · Part 3 匹配：演讲反馈", 25), read("r4", "阅读 · Summary + 句尾匹配：Repair Café", 25), speak("s15", "口语 · Part 2：一本影响你的书", 25)
  ]},
  { day: 28, week: 4, phase: 3, title: "Part 4 笔记 + 阅读 T/F/NG + 口语技能题", goal: "Part 4 笔记、阅读判断和技能题，为第一次考核做手感。", tip: "Part 4 只记关键词；T/F/NG 只依据原文。", tasks: [
    words(20), listen("l7", "听力 · Part 4 笔记：城市农业", 25), read("r1", "阅读 · T/F/NG：城市降温", 25), speak("s16", "口语 · Part 2：想学的一项技能", 25)
  ]},
  { day: 30, week: 5, phase: 3, title: "第一次全真考核：剑桥 21 Test 1", goal: "第 1 个月学完，听读写一次做完；口语做全真口语模考。", tip: "第一次考核不追求高分；严格计时、不查词，把四个分数和 3 个错因记下来。", mock: true, tasks: [
    words(20), mock("m21-1-full", 175), speak("s25", "口语 · 第一次全真口语模考", 20)
  ]},
  { day: 34, week: 5, phase: 3, title: "Part 4 二刷 + 阅读 T/F/NG + 口语 Part 3 媒体", goal: "考核后的查漏：听力 Part 4、阅读判断和媒体题。", tip: "先看错因再做题，不追求题量。", tasks: [
    words(20), listen("l8", "听力 · Part 4 笔记：睡眠与记忆", 25), read("r2", "阅读 · T/F/NG 专项：机器老师", 25), speak("s20", "口语 · Part 3：Media & advertising", 25)
  ]},
  { day: 45, week: 7, phase: 4, title: "第二次全真考核：剑桥 21 Test 2", goal: "第 1.5 个月考核；听读写一次做完，口语做全真口语模考。", tip: "按考试顺序完成；先记 3 个错因，再进写作重写。", mock: true, tasks: [
    words(20), mock("m21-2-full", 175), speak("s26", "口语 · 第二次全真口语模考", 20)
  ]},
  { day: 56, week: 8, phase: 5, title: "写作重写：Task 2 远程办公", goal: "把之前的 Task 2 在 40 分钟内重写，重点改结构和语法。", tip: "不背旧稿；只保留论点，重写句子。", tasks: [
    words(20), write("w4", "Task 2 重写 · 远程办公", 40), speak("s17", "口语 · Part 3 复习：科技与教育", 20)
  ]},
  { day: 57, week: 9, phase: 5, title: "写作重写：Task 2 青少年犯罪", goal: "40 分钟重写青少年犯罪，练措施与原因对应。", tip: "每个主体段只做一件事；措施必须回应原因。", tasks: [
    words(20), write("w5", "Task 2 重写 · 青少年犯罪", 40), read("r2", "阅读 · T/F/NG 复习：机器老师", 20)
  ]},
  { day: 58, week: 9, phase: 5, title: "写作重写：Task 2 体育赞助", goal: "40 分钟重写体育赞助，练 to what extent。", tip: "焦点是 affects sports，不是广告本身。", tasks: [
    words(20), write("w7", "Task 2 重写 · 体育赞助", 40), speak("s18", "口语 · Part 3 复习：工作与休闲", 20)
  ]},
  { day: 59, week: 9, phase: 5, title: "写作重写：Task 2 国际旅游", goal: "40 分钟重写国际旅游，限定 local communities。", tip: "不要写到全球旅游，只写当地社区。", tasks: [
    words(20), write("w9", "Task 2 重写 · 旅游对当地社区", 40), listen("l2", "听力 · Part 1 复习：健身房会员", 20)
  ]},
  { day: 8, week: 2, phase: 2, title: "复盘摸底，不急着刷题", goal: "回看第一天听力/阅读诊断，把错因写清楚。", tip: "只复盘已经做过的内容；把同义替换成对抄下来。", tasks: [
    words(20), listen("l1", "听力 · 摸底复盘：摄影课报名", 20), read("r1", "阅读 · 摸底复盘：城市降温", 20), speak("s6", "口语 · Part 1：Travel", 20)
  ]},
  { day: 15, week: 3, phase: 2, title: "复盘听力表格与阅读判断", goal: "回看 Part 1 表格和 T/F/NG，口语继续。", tip: "错题写错因，不只记答案；同义替换成对抄。", tasks: [
    words(20), listen("l2", "听力 · Part 1 表格复习：健身房会员", 20), read("r2", "阅读 · T/F/NG 复习：机器老师", 20), speak("s12", "口语 · Part 1：未来计划", 25)
  ]},
  { day: 22, week: 4, phase: 3, title: "复盘 Part 2/3 与阅读", goal: "把 Part 2 单选、阅读标题和口语工作休闲连起来。", tip: "把 3 个最常见的错因写进错题本。", tasks: [
    words(20), listen("l4", "听力 · Part 2 单选复习：博物馆导览", 20), read("r3", "阅读 · 段落标题复习：睡眠与记忆", 20), speak("s18", "口语 · Part 3：工作与休闲", 25)
  ]},
  { day: 29, week: 5, phase: 3, title: "复盘 Part 4 与阅读", goal: "回看 Part 4 笔记和阅读 Summary，口语教育职业。", tip: "标出最接近和差距最大的科目。", tasks: [
    words(20), listen("l8", "听力 · Part 4 复盘：睡眠与记忆", 20), read("r4", "阅读 · Summary 复盘：Repair Café", 20), speak("s24", "口语 · Part 3：教育与职业", 25)
  ]},
  { day: 60, week: 9, phase: 5, title: "第三次全真考核：剑桥 21 Test 3", goal: "第 2 个月收口；听读写和口语都按考试来。", tip: "严格计时；考完先复盘 3 个错因，再进最后 30 天。", mock: true, tasks: [
    words(20), mock("m21-3-full", 175), speak("s27", "口语 · 第三次全真口语模考", 20)
  ]}
];
for (const revised of revisedDays) {
  const index = days.findIndex((item) => item.day === revised.day);
  if (index === -1) throw new Error(`cannot revise missing day ${revised.day}`);
  days[index] = revised;
}

const lateStudy = [
  { day: 61, week: 9, phase: 5, w: "w15", other: { type: "read", ref: "r1", min: 20 }, sp: "s1", spMin: 15 },
  { day: 62, week: 9, phase: 5, w: "t2", other: { type: "listen", ref: "l1", min: 20 }, sp: "s2", spMin: 15 },
  { day: 63, week: 9, phase: 5, w: "w16", other: { type: "read", ref: "r2", min: 20 }, sp: "s3", spMin: 15 },
  { day: 64, week: 10, phase: 5, w: "t3", other: { type: "listen", ref: "l2", min: 20 }, sp: "s4", spMin: 15 },
  { day: 65, week: 10, phase: 5, w: "w2", other: { type: "read", ref: "r3", min: 20 }, sp: "s5", spMin: 15 },
  { day: 66, week: 10, phase: 5, w: "t4", other: { type: "listen", ref: "l3", min: 20 }, sp: "s6", spMin: 15 },
  { day: 67, week: 10, phase: 5, w: "w3", other: null, sp: "s7", spMin: 25 },
  { day: 68, week: 10, phase: 5, w: "t5", other: { type: "listen", ref: "l6", min: 20 }, sp: "s8", spMin: 25 },
  { day: 69, week: 10, phase: 5, w: "w8", other: null, sp: "s9", spMin: 25 },
  { day: 70, week: 10, phase: 5, w: "w10", other: null, sp: "s10", spMin: 25 },
  { day: 71, week: 11, phase: 5, w: "w6", other: { type: "listen", ref: "l4", min: 20 }, sp: "s11", spMin: 25 },
  { day: 72, week: 11, phase: 5, w: "w12", other: null, sp: "s12", spMin: 25 },
  { day: 73, week: 11, phase: 5, w: "w13", other: { type: "listen", ref: "l7", min: 20 }, sp: "s13", spMin: 25 },
  { day: 74, week: 11, phase: 5, w: "t1", other: { type: "read", ref: "r4", min: 20 }, sp: "s14", spMin: 25 },
  { day: 76, week: 12, phase: 6, w: "w9", other: null, sp: "s15", spMin: 25 },
  { day: 77, week: 12, phase: 6, w: "w11", other: null, sp: "s16", spMin: 25 },
  { day: 78, week: 12, phase: 6, w: "w14", other: { type: "read", ref: "r1", min: 20 }, sp: "s21", spMin: 20 },
  { day: 79, week: 12, phase: 6, w: "w14", other: { type: "listen", ref: "l5", min: 20 }, sp: "s22", spMin: 20 },
  { day: 80, week: 12, phase: 6, w: "w2", other: { type: "read", ref: "r4", min: 20 }, sp: "s23", spMin: 20 },
  { day: 81, week: 12, phase: 6, w: "w8", other: null, sp: "s24", spMin: 20 },
  { day: 82, week: 12, phase: 6, w: "w16", other: { type: "listen", ref: "l8", min: 20 }, sp: "s1", spMin: 15 },
  { day: 83, week: 12, phase: 6, w: "w15", other: { type: "read", ref: "r3", min: 20 }, sp: "s2", spMin: 15 },
  { day: 84, week: 12, phase: 6, w: "w5", other: { type: "listen", ref: "l1", min: 20 }, sp: "s3", spMin: 15 },
  { day: 85, week: 13, phase: 6, w: "w7", other: null, sp: "s4", spMin: 15 },
  { day: 86, week: 13, phase: 6, w: "w9", other: { type: "read", ref: "r1", min: 20 }, sp: "s5", spMin: 15 },
  { day: 87, week: 13, phase: 6, w: "w10", other: { type: "listen", ref: "l2", min: 20 }, sp: "s6", spMin: 15 },
  { day: 88, week: 13, phase: 6, w: "w11", other: { type: "read", ref: "r2", min: 20 }, sp: "s7", spMin: 20 },
  { day: 89, week: 13, phase: 6, w: "w13", other: null, sp: "s8", spMin: 20, plan: true }
];
const lateTasks = (spec) => {
  const tasks = [words(20, "雅思单词 · 滚动复习"), write(spec.w, null, spec.plan ? 25 : (CONTENT.writing[spec.w]?.taskType === 2 ? 40 : 30), spec.plan ? { mode: "plan" } : {})];
  if (spec.other) {
    tasks.push(spec.other.type === "read" ? read(spec.other.ref, null, spec.other.min) : listen(spec.other.ref, null, spec.other.min));
  }
  tasks.push(spec.sp ? speak(spec.sp, null, spec.spMin) : null);
  if (spec.day === 89) tasks.push(article("a11", 10));
  return tasks.filter(Boolean);
};
const lateDays = lateStudy.map((spec) => ({
  day: spec.day, week: spec.week, phase: spec.phase,
  title: spec.plan ? "考前轻量：写作提纲 + 口语热身" : `写作强化：${CONTENT.writing[spec.w]?.title || spec.w}`,
  goal: spec.plan ? "只看提纲和错题，不刷新题。" : "用完整写作和一项听/读 + 口语，保持 8.0 训练强度。",
  tip: spec.plan ? "把最后两天留给睡眠和证件。" : "写作先审题，再动笔；听读只看错因，不追求题量。",
  tasks: lateTasks(spec)
}));
const checkpointDay = (day, week, phase, title, mockRef, speakRef, goal, tip) => ({
  day, week, phase, title, goal, tip, mock: true, tasks: [
    words(20, "雅思单词 · 滚动复习"), mock(mockRef, 175), speak(speakRef, null, 20)
  ]
});
lateDays.push(checkpointDay(75, 11, 5, "第四次全真考核：剑桥 21 Test 4", "m21-4-full", "s28", "第 2.5 个月考核；剑桥 21 最后一套。", "按考场流程完成；口语做全真口语模考。"));
lateDays.push(checkpointDay(90, 13, 6, "第五次全真考核：剑桥 20 Test 1", "m20-1-full", "s29", "90 天最后一场全真考核；听读写和口语按考试来。", "分数只作最后校准；做完按错因轻量复习，别再加新题。"));
lateDays.sort((a, b) => a.day - b.day);
days.push(...lateDays);

// Full checkpoints are moved to Sundays so the 205-minute mock does not land on
// a workday. Day 1-30 is the first study month; Day 31 is the first checkpoint.
const swapDayPayloads = (first, second) => {
  const a = days.findIndex((day) => day.day === first);
  const b = days.findIndex((day) => day.day === second);
  if (a === -1 || b === -1) throw new Error(`cannot swap day ${first}/${second}`);
  const firstDay = days[a];
  const secondDay = days[b];
  days[a] = { ...secondDay, day: first };
  days[b] = { ...firstDay, day: second };
};
swapDayPayloads(30, 31);
swapDayPayloads(59, 60);
swapDayPayloads(73, 75);
swapDayPayloads(87, 90);

function resolveTitle(task) {
  const c = CONTENT;
  switch (task.type) {
    case "article": return c.articles[task.ref]?.title;
    case "listening": return c.listening[task.ref] ? `听力 · Part ${c.listening[task.ref].part}：${c.listening[task.ref].title}` : null;
    case "reading": return c.reading[task.ref]?.title;
    case "writing": return c.writing[task.ref]?.title;
    case "speaking": return c.speaking[task.ref]?.title;
    case "vocab": return c.vocab[task.ref]?.title;
    case "words": return task.title || "雅思单词";
    case "mock": return c.mocks[task.ref]?.title;
    case "paper": return c.papers[task.ref]?.title;
    case "booking": return c.booking[task.ref]?.title;
    default: return null;
  }
}

function validateAndFinalize() {
  if (days.length !== 90) throw new Error(`plan must have 90 days, got ${days.length}`);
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
    case "words": return "V";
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
