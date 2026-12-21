// Short optional drills. They are picked by the weakest skill and its current
// gap: "foundation" when the gap is at least 1.0 band, otherwise "refine".
// They add targeted practice without changing the 60-day core plan.
import { LISTENING } from "./listening.js";
import { READING } from "./reading.js";
import { WRITING } from "./writing.js";
import { SPEAKING } from "./speaking.js";

export const BASE_DRILLS = [
  // ---------- listening · foundation ----------
  {
    id: "l-found-1",
    task: { type: "listening", ref: "l2", label: "听力《健身房会员》Q1–Q3", note: "只做前 3 题，核对数字、日期和拼写。" }, skill: "listening", tier: "foundation",
    title: "数字、日期和拼写",
    minutes: 10,
    why: "先把最容易漏掉的数字和专有名词写对，听力分数才会先稳下来。",
    steps: [
      "打开上面的具体听力任务，挑一个 20–30 秒的片段，先不看原文。",
      "听 3 遍，写下所有数字、日期、人名和地名；第 3 遍可以暂停。",
      "对照原文，只改听错的词，再把这一段跟读 1 遍。"
    ],
    win: "能在这个片段里准确写出 3 个数字或专有名词。"
  },
  {
    id: "l-found-2",
    task: { type: "listening", ref: "l3", label: "听力《社区花园导览》Q1–Q2", note: "只听前 2 题，回听连读和弱读处。" }, skill: "listening", tier: "foundation",
    title: "连读、弱读和丢音",
    minutes: 10,
    why: "答案常藏在读得很快的连接处；听不出来不是词汇量不够，是切分没跟上。",
    steps: [
      "从上面的具体听力任务里截一段 15–20 秒，先听后看原文。",
      "用铅笔圈出没听清的地方，再听 3 遍，尝试只听那一小段。",
      "对照原文标出连读或弱读；跟读 2 遍，速度放到 0.8–1.0×。"
    ],
    win: "能标出 2 处连读/弱读，并跟读完整的一句话。"
  },
  {
    id: "l-found-3",
    task: { type: "listening", ref: "l4", label: "听力《博物馆导览》Q1–Q3", note: "先预测 3 个空的答案类型，再听。" }, skill: "listening", tier: "foundation",
    title: "先判断答案类型",
    minutes: 10,
    why: "预读时先想‘这里要写什么’，比听完整句再回忆更稳。",
    steps: [
      "只看上面具体听力任务的题干，遮住答案，标出每空该填数字、日期、地点还是名词。",
      "不播放音频，先预测 1–2 个可能的词。",
      "再听一遍，只核对答案类型是否听对；错的地方写一句为什么。"
    ],
    win: "准确预测 4 个空格的答案类型。"
  },
  // ---------- listening · refine ----------
  {
    id: "l-refine-1",
    task: { type: "listening", ref: "l5", label: "听力《城市蜜蜂研究》Q1–Q3", note: "找题干和原文的同义替换。" }, skill: "listening", tier: "refine",
    title: "同义替换听辨",
    minutes: 10,
    why: "冲 8.0 时，听到的不是原词，而是换了说法的答案。",
    steps: [
      "在上面具体听力任务的原文里找出 2 组‘题干词 → 原文词’的同义替换。",
      "遮住原文，只重听这两处，确认自己能在第二次听出替换。",
      "把两组替换抄进错题本，隔天再听一次。"
    ],
    win: "能写出 2 组同义替换，并说出它们出现的位置。"
  },
  {
    id: "l-refine-2",
    task: { type: "listening", ref: "l6", label: "听力《演讲反馈》Q1–Q3", note: "听出先说成什么、最后改成什么。" }, skill: "listening", tier: "refine",
    title: "转折和纠正",
    minutes: 10,
    why: "but / actually / sorry 后面的内容经常改写前面的答案。",
    steps: [
      "在上面具体听力任务的原文里找 2 处转折、纠正或让步表达。",
      "重听对应片段，写清‘先说成什么，最后改成什么’。",
      "再听一遍，确认自己只记最终答案。"
    ],
    win: "能在 2 处干扰信息中写出最终答案。"
  },
  {
    id: "l-refine-3",
    task: { type: "listening", ref: "l8", label: "听力《睡眠与记忆讲座》Q1–Q3", note: "听 Part 4 结构并记关键词。" }, skill: "listening", tier: "refine",
    title: "Part 4 结构笔记",
    minutes: 10,
    why: "Part 4 的长度靠结构支撑；只记单词很容易丢主线。",
    steps: [
      "找上面具体听力任务里相对完整的一个 Part 4（或一个 1 分钟段落）。",
      "第一遍只记结构：开头、转折、例子、结论。",
      "第二遍补关键词；最后用 3 句话复述这一段的逻辑。"
    ],
    win: "能在 60 秒内说出这一段的结构和 3 个关键词。"
  },
  // ---------- reading · foundation ----------
  {
    id: "r-found-1",
    task: { type: "reading", ref: "r1", label: "阅读《The quiet revolution in urban cooling》Q1–Q2", note: "只做前 2 题，画出定位句。" }, skill: "reading", tier: "foundation",
    title: "定位词回原文",
    minutes: 10,
    why: "阅读先准，再快；找不到定位句时，速度没有意义。",
    steps: [
      "挑上面具体阅读任务里一道错题或没把握的题，只看题干。",
      "圈出 2 个定位词，回原文找到对应句，用直线画出来。",
      "核对答案，写一句‘我原本以为在问什么，原文实际在说什么’。"
    ],
    win: "能找到定位句，并说出定位词和答案的关系。"
  },
  {
    id: "r-found-2",
    task: { type: "reading", ref: "r2", label: "阅读《When machines learn to teach》Q1–Q2", note: "写出 2 组同义替换。" }, skill: "reading", tier: "foundation",
    title: "同义替换成对抄",
    minutes: 10,
    why: "阅读的题干和原文几乎不重复原词，靠同义替换定位。",
    steps: [
      "从上面具体阅读任务里挑 2 组题干与原文的同义替换。",
      "写成‘题干：____ → 原文：____’。",
      "遮住题干，只看原文的表达，回想题目怎么问。"
    ],
    win: "能写出 2 组同义替换，并复述题干问法。"
  },
  {
    id: "r-found-3",
    task: { type: "reading", ref: "r1", label: "阅读《The quiet revolution in urban cooling》Q1–Q3", note: "写出 T/F/NG 的证据句。" }, skill: "reading", tier: "foundation",
    title: "T/F/NG 证据句",
    minutes: 10,
    why: "T/F/NG 只看原文，不靠常识；关键是写出证据。",
    steps: [
      "挑一道 T/F/NG 题，回到原文找到证据句。",
      "如果是 FALSE，写出‘原文与题干哪里矛盾’；如果是 NOT GIVEN，写“原文没有给出什么”。",
      "不看答案重新判一次，再核对。"
    ],
    win: "能为一道题写出完整证据，而不是只写答案。"
  },
  // ---------- reading · refine ----------
  {
    id: "r-refine-1",
    task: { type: "reading", ref: "r3", label: "阅读《The science of a good night’s sleep》Q1–Q2", note: "概括段落功能。" }, skill: "reading", tier: "refine",
    title: "段落功能 5 词",
    minutes: 10,
    why: "标题题和段落信息题考查的是段落功能，不是单词记忆。",
    steps: [
      "挑上面具体阅读任务的文章的一个段落，用不超过 5 个词概括它的功能。",
      "再标出这段的主题词和作者态度词。",
      "看下一段的开头，判断两段之间是并列、转折还是举例。"
    ],
    win: "5 个词内概括段落功能，并说出与下一段的逻辑关系。"
  },
  {
    id: "r-refine-2",
    task: { type: "reading", ref: "r4", label: "阅读《The repair café movement》Q1–Q2", note: "逐个解释错项。" }, skill: "reading", tier: "refine",
    title: "错项为什么错",
    minutes: 10,
    why: "8.0 的关键不是多做，而是能识别选项的常见陷阱。",
    steps: [
      "挑一道错了的选择题，逐个看 B/C/D 为什么错。",
      "写出每个错项的陷阱：偷换、过度、反义、无依据。",
      "只看原文，重新选一次。"
    ],
    win: "能说出 2 个错项的具体错因。"
  },
  {
    id: "r-refine-3",
    task: { type: "reading", ref: "r2", label: "阅读《When machines learn to teach》Q1–Q4", note: "限时 8 分钟完成。" }, skill: "reading", tier: "refine",
    title: "8 分钟定位",
    minutes: 10,
    why: "限时不是加快阅读，而是更快放弃错误路径。",
    steps: [
      "挑上面具体阅读任务的一组 3–4 题，设定 8 分钟。",
      "先做有把握的，卡住的题标星并跳过；到时间停。",
      "复盘：时间花在哪里，下一次先把哪一步砍掉。"
    ],
    win: "8 分钟内做完一组题，并说出时间超支的原因。"
  },
  // ---------- writing · foundation ----------
  {
    id: "w-found-1",
    task: { type: "writing", ref: "w2", label: "写作《大学教育应该免费吗》· 开头段", note: "只写开头段 3 句，做主语/谓语检查。" }, skill: "writing", tier: "foundation",
    title: "主谓宾检查",
    minutes: 10,
    why: "基础段作文最常见的问题不是高级词，而是句子结构没站稳。",
    steps: [
      "从上面具体写作任务里挑 3 句，依次标出主语、谓语和宾语。",
      "把缺谓语、双谓语或主语跑偏的句子改到只有 1 个主谓结构。",
      "把改好的 3 句读一遍，看看是不是更清楚。"
    ],
    win: "3 个句子都有清楚的主语和谓语。"
  },
  {
    id: "w-found-2",
    task: { type: "writing", ref: "w4", label: "写作《远程办公的利与弊》· 2 个连接句", note: "只写 2 个连接句，不写全文。" }, skill: "writing", tier: "foundation",
    title: "两句一连接",
    minutes: 10,
    why: "先学会把两个短句连得准确，再追求复杂句。",
    steps: [
      "从上面具体写作任务里挑两个相邻短句。",
      "分别用 because / while / which 连接，保持语法正确。",
      "比较两个版本，选最自然的一句抄下来。"
    ],
    win: "写出 2 个语法正确、意思清楚的连接句。"
  },
  {
    id: "w-found-3",
    task: { type: "writing", ref: "w7", label: "写作《体育赞助是好事吗》· 一段语法检查", note: "只检查一段的 5 类高频错误。" }, skill: "writing", tier: "foundation",
    title: "五个常见语法点",
    minutes: 10,
    why: "把自己的高频错误清零，比再背十个模板更提分。",
    steps: [
      "检查上面具体写作任务里写过的 1 段：时态、单复数、冠词、介词、主谓一致。",
      "每类只挑 1 个错误，在旁边写出改法。",
      "把这一段重新抄一遍，只保留改对的版本。"
    ],
    win: "能说出自己的 5 类高频错误并各改 1 处。"
  },
  // ---------- writing · refine ----------
  {
    id: "w-refine-1",
    task: { type: "writing", ref: "w8", label: "写作《广告让我们买不需要的东西？》· 2 句升级", note: "只升级 2 句，不重写全文。" }, skill: "writing", tier: "refine",
    title: "句子升级",
    minutes: 10,
    why: "冲 7 分以上，不是写更难的词，而是每个句子承担更精确的信息。",
    steps: [
      "从上面具体写作任务里挑 2 句。",
      "分别加一个具体数据、比较或结果，不要堆形容词。",
      "把升级前后并排放，选更具体、不啰嗦的版本。"
    ],
    win: "2 个句子都增加了具体信息，且没有变长到失控。"
  },
  {
    id: "w-refine-2",
    task: { type: "writing", ref: "w9", label: "写作《国际旅游对当地社区》· 主题句", note: "只写一个主体段的主题句。" }, skill: "writing", tier: "refine",
    title: "段落主题句",
    minutes: 10,
    why: "段落的第一句要给方向，后面的内容才有位置。",
    steps: [
      "挑上面具体写作任务中的一个主体段。",
      "把主题句单独拿出来，看它是否直接回答了题目。",
      "如果没有，重写主题句；再检查段尾有没有回扣。"
    ],
    win: "能写出一个直接回答问题、且能统领全段的主题句。"
  },
  {
    id: "w-refine-3",
    task: { type: "writing", ref: "w13", label: "写作《教育为了工作，还是成为完整的人》· 3 个词替换", note: "只替换 3 个泛词。" }, skill: "writing", tier: "refine",
    title: "词汇精确化",
    minutes: 10,
    why: "高级词不一定加分，精确搭配才会。",
    steps: [
      "从上面具体写作任务里圈出 3 个泛词（如 good, bad, thing, people）。",
      "换成更准确的搭配，并保持语法正确。",
      "读一遍，确认换词后意思更清楚而不是更绕。"
    ],
    win: "3 个泛词都换成了更精确的表达。"
  },
  // ---------- speaking · foundation ----------
  {
    id: "s-found-1",
    task: { type: "speaking", ref: "s1", label: "口语《Work or study》Q1–Q2", note: "只答前 2 题，每题 3 句。" }, skill: "speaking", tier: "foundation",
    title: "Part 1 三句法",
    minutes: 10,
    why: "Part 1 不需要长篇大论；观点 + 原因 + 例子就能站住。",
    steps: [
      "挑上面具体口语任务里的一个 Part 1 问题。",
      "先用一句话回答观点，再补原因和一个具体例子。",
      "录音 45 秒，回听一遍，只记一个可以改的点。"
    ],
    win: "用 3 句话答完一个问题，时长约 30–45 秒。"
  },
  {
    id: "s-found-2",
    task: { type: "speaking", ref: "s2", label: "口语《Hometown》Q1–Q2", note: "跟读/重录前 2 题，练节奏。" }, skill: "speaking", tier: "foundation",
    title: "跟读节奏",
    minutes: 10,
    why: "发音和流利度先从节奏、重音和停顿练起。",
    steps: [
      "从上面具体口语任务的范例或自己录音里挑 20 秒。",
      "先听一遍，标出重读音和停顿。",
      "跟读 3 遍，最后一遍录音对比。"
    ],
    win: "跟读 20 秒，重音和停顿基本对上。"
  },
  {
    id: "s-found-3",
    task: { type: "speaking", ref: "s3", label: "口语《Technology》Q1", note: "只录 1 题，回听 30 秒。" }, skill: "speaking", tier: "foundation",
    title: "录音回听",
    minutes: 10,
    why: "先听见自己的卡顿，才改得掉；只练不听，错误会重复。",
    steps: [
      "回听上面具体口语任务的录音 30 秒。",
      "记下一个卡顿点和一处可以替换的词。",
      "把这一题重录一遍，只改这两处。"
    ],
    win: "重录时减少了 1 个卡顿，换掉了 1 个词。"
  },
  // ---------- speaking · refine ----------
  {
    id: "s-refine-1",
    task: { type: "speaking", ref: "s17", label: "口语《科技与教育》Q1–Q2", note: "只答前 2 题，两面回答。" }, skill: "speaking", tier: "refine",
    title: "Part 3 两面答",
    minutes: 10,
    why: "Part 3 要的是分析，不是罗列；两面答让观点更有层次。",
    steps: [
      "挑上面具体口语任务里的一个 Part 3 问题。",
      "先用 one side / on the other hand 给出两面，再给结论。",
      "录音 60 秒，回听是否两面都说清。"
    ],
    win: "60 秒内给出两面，并明确自己的立场。"
  },
  {
    id: "s-refine-2",
    task: { type: "speaking", ref: "s18", label: "口语《工作与休闲》Q1", note: "只答 1 题，换 2 个自然连接。" }, skill: "speaking", tier: "refine",
    title: "连接词升级",
    minutes: 10,
    why: "少用 very / good / and，换成自然的连接和评价。",
    steps: [
      "从上面具体口语任务的回答里找出 2 个很泛的连接或形容词。",
      "分别换成更自然的表达（如 the thing is / what matters is / that said）。",
      "把替换后的版本说 2 遍，确保不是背出来的。"
    ],
    win: "用 2 个自然的连接或评价替换泛词。"
  },
  {
    id: "s-refine-3",
    task: { type: "speaking", ref: "s7", label: "口语 Part 2《一个影响你的人》", note: "只补 1 个具体细节后重录。" }, skill: "speaking", tier: "refine",
    title: "第二遍更具体",
    minutes: 10,
    why: "第二遍不需要重说一遍，只要把细节和例子加进去。",
    steps: [
      "挑上面具体口语任务的一道 Part 2，先说 1 分钟。",
      "回听，标出只有观点没有例子的地方。",
      "重录时只增加 1 个具体细节，不换故事。"
    ],
    win: "重录版比第一版多了 1 个具体细节，时长更稳。"
  }
];


// 120 concrete assignments: 24 drills × 5 target tasks. The target pool is
// split into 15 foundation and 15 refine tasks for each skill.
const titleOf = (items, id) => items.find((item) => item.id === id)?.title || id;

const listeningTarget = (ref, scope) => ({
  type: "listening",
  ref,
  label: `听力《${titleOf(LISTENING, ref)}》${scope}`,
  note: `只做 ${scope}，做完核对答案。`
});
const readingTarget = (ref, scope) => ({
  type: "reading",
  ref,
  label: `阅读《${titleOf(READING, ref)}》${scope}`,
  note: `只做 ${scope}，做完核对定位句或证据句。`
});
const writingTarget = (ref, scope) => ({
  type: "writing",
  ref,
  label: `写作《${titleOf(WRITING, ref)}》· ${scope}`,
  note: `只写${scope}，不写全文。`
});
const speakingTarget = (ref, scope) => {
  const isPart2 = scope === "Part 2";
  return {
    type: "speaking",
    ref,
    label: isPart2 ? `口语 Part 2《${titleOf(SPEAKING, ref)}》` : `口语《${titleOf(SPEAKING, ref)}》${scope}`,
    note: isPart2 ? "只准备 1 分钟，录音 2 分钟；只加 1 个具体细节。" : `只答 ${scope}，每题 3 句。`
  };
};

const listeningSpecs = [
  ["l1", "Q1–Q2"], ["l1", "Q3–Q4"], ["l1", "Q5–Q6"],
  ["l2", "Q1–Q2"], ["l2", "Q3–Q4"], ["l2", "Q5–Q6"],
  ["l3", "Q1–Q2"], ["l3", "Q3–Q5"], ["l3", "Q1–Q3"],
  ["l4", "Q1–Q2"], ["l4", "Q3–Q5"], ["l4", "Q1–Q3"],
  ["l5", "Q1–Q2"], ["l5", "Q3–Q5"], ["l5", "Q1–Q3"],
  ["l6", "Q1–Q2"], ["l6", "Q3–Q4"], ["l6", "Q5–Q6"],
  ["l7", "Q1–Q2"], ["l7", "Q3–Q4"], ["l7", "Q5–Q6"],
  ["l8", "Q1–Q2"], ["l8", "Q3–Q4"], ["l8", "Q5–Q6"],
  ["l8", "Q2–Q5"], ["l7", "Q2–Q5"], ["l6", "Q1–Q3"],
  ["l7", "Q1–Q3"], ["l8", "Q1–Q3"], ["l6", "Q2–Q4"]
];
const readingSpecs = [
  ["r1", "Q1–Q2"], ["r1", "Q3–Q4"], ["r1", "Q5–Q6"], ["r1", "Q1–Q3"], ["r1", "Q4–Q6"],
  ["r2", "Q1–Q2"], ["r2", "Q3–Q4"], ["r2", "Q5–Q6"], ["r2", "Q1–Q3"], ["r2", "Q4–Q6"],
  ["r3", "Q1–Q2"], ["r3", "Q3–Q4"], ["r3", "Q5–Q6"], ["r3", "Q1–Q3"], ["r3", "Q4–Q6"],
  ["r4", "Q1–Q2"], ["r4", "Q3–Q4"], ["r4", "Q5–Q6"], ["r4", "Q1–Q3"], ["r4", "Q4–Q6"],
  ["r1", "Q1–Q4"], ["r1", "Q2–Q5"], ["r1", "Q3–Q6"],
  ["r2", "Q1–Q4"], ["r2", "Q2–Q5"], ["r2", "Q3–Q6"],
  ["r3", "Q1–Q4"], ["r3", "Q2–Q5"], ["r3", "Q3–Q6"],
  ["r4", "Q1–Q4"]
];
const writingSpecs = [
  ["w2", "开头段"], ["w3", "主体段"], ["w4", "开头段"], ["w5", "主体段"], ["w6", "主体段"],
  ["w7", "开头段"], ["w8", "主体段"], ["w9", "结尾段"], ["w11", "开头段"], ["w12", "主体段"],
  ["w13", "开头段"], ["w14", "主体段"], ["w15", "提纲"], ["w16", "主体段"], ["w1", "开头段"],
  ["t1", "开头段"], ["t2", "概述"], ["t3", "细节段"], ["t4", "开头段"], ["t5", "概述"],
  ["t6", "细节段"], ["t7", "开头段"], ["t8", "概述"], ["t9", "细节段"], ["t10", "开头段"],
  ["t11", "概述"], ["w1", "主体段"], ["w6", "开头段"], ["w11", "主体段"], ["w14", "结尾段"]
];
const speakingSpecs = [
  ["s1", "Q1–Q2"], ["s2", "Q1–Q2"], ["s3", "Q1–Q2"], ["s4", "Q1–Q2"], ["s5", "Q1–Q2"], ["s6", "Q1–Q2"],
  ["s1", "Q3–Q4"], ["s2", "Q3–Q4"], ["s3", "Q3–Q4"], ["s4", "Q3–Q4"], ["s5", "Q3–Q4"], ["s6", "Q3–Q4"],
  ["s1", "Q1"], ["s2", "Q1"], ["s3", "Q1"],
  ["s7", "Part 2"], ["s8", "Part 2"], ["s9", "Part 2"], ["s10", "Part 2"], ["s11", "Part 2"],
  ["s12", "Part 2"], ["s13", "Part 2"], ["s14", "Part 2"], ["s15", "Part 2"], ["s16", "Part 2"],
  ["s17", "Q1–Q2"], ["s18", "Q1–Q2"], ["s19", "Q1–Q2"], ["s20", "Q1–Q2"], ["s17", "Q3–Q4"]
];

const TARGET_POOLS = {
  listening: listeningSpecs.map(([ref, scope]) => listeningTarget(ref, scope)),
  reading: readingSpecs.map(([ref, scope]) => readingTarget(ref, scope)),
  writing: writingSpecs.map(([ref, scope]) => writingTarget(ref, scope)),
  speaking: speakingSpecs.map(([ref, scope]) => speakingTarget(ref, scope))
};

const generated = [];
for (const skill of ["listening", "reading", "writing", "speaking"]) {
  for (const tier of ["foundation", "refine"]) {
    const methods = BASE_DRILLS.filter((drill) => drill.skill === skill && drill.tier === tier);
    const pool = TARGET_POOLS[skill];
    const tierTargets = tier === "foundation" ? pool.slice(0, 15) : pool.slice(15);
    const variants = [];
    methods.forEach((method, methodIndex) => {
      for (let variantIndex = 0; variantIndex < 5; variantIndex += 1) {
        const target = tierTargets[methodIndex * 5 + variantIndex];
        variants.push({ ...method, task: target, _variant: variantIndex, _method: methodIndex });
      }
    });
    variants.sort((a, b) => a._variant - b._variant || a._method - b._method);
    for (const item of variants) {
      const { _variant, _method, ...rest } = item;
      generated.push({ ...rest, id: `${rest.id}-v${_variant + 1}` });
    }
  }
}

export const FOCUS_DRILLS = generated;

export function focusDrillFor(ability, dayNo = 1) {
  if (!ability?.diagnosticsDone) return null;
  const skill = ability.weakest;
  const gap = Number(ability.gaps?.[skill] ?? 0);
  const tier = gap >= 1 ? "foundation" : "refine";
  let candidates = FOCUS_DRILLS.filter((drill) => drill.skill === skill && drill.tier === tier);
  if (!candidates.length) candidates = FOCUS_DRILLS.filter((drill) => drill.skill === skill);
  if (!candidates.length) return null;
  const n = Math.max(1, Number(dayNo) || 1);
  return { ...candidates[(n - 1) % candidates.length], skill, tier };
}

const SKILL_ORDER = ["listening", "reading", "writing", "speaking"];

/**
 * 8.0 route: two short drills, one for each of the two weakest skills. This is
 * the extra daily load that makes the plan harder than the old one-drill version.
 */
export function focusDrillsFor(ability, dayNo = 1) {
  if (!ability?.diagnosticsDone) return [];
  const byGap = [...SKILL_ORDER].sort((a, b) => {
    const gapDiff = Number(ability.gaps?.[b] ?? 0) - Number(ability.gaps?.[a] ?? 0);
    const bandDiff = (ability.bands?.[a] ?? 0) - (ability.bands?.[b] ?? 0);
    return gapDiff || bandDiff || SKILL_ORDER.indexOf(a) - SKILL_ORDER.indexOf(b);
  });
  const skills = [...new Set([...(ability.weakestSkills || []), ...byGap])].slice(0, 2);
  const n = Math.max(1, Number(dayNo) || 1);
  return skills.map((skill, index) => {
    const gap = Number(ability.gaps?.[skill] ?? 0);
    const tier = gap >= 1 ? "foundation" : "refine";
    let candidates = FOCUS_DRILLS.filter((drill) => drill.skill === skill && drill.tier === tier);
    if (!candidates.length) candidates = FOCUS_DRILLS.filter((drill) => drill.skill === skill);
    if (!candidates.length) return null;
    const pick = candidates[(n - 1 + index) % candidates.length];
    return { ...pick, skill, tier };
  }).filter(Boolean);
}
