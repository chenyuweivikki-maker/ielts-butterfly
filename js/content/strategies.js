// Exam strategies distilled from official IELTS/BC/IDP preparation guidance.
// The wording here is adapted for this app; links point to the original sources.
export const STRATEGY_SOURCES = {
  bcHow: {
    label: "British Council · How IELTS works",
    url: "https://takeielts.britishcouncil.org/what-is-ielts/how-it-works"
  },
  bcDay: {
    label: "British Council · IELTS test day advice",
    url: "https://takeielts.britishcouncil.org/what-is-ielts/test-day-advice"
  },
  ieltsGuide: {
    label: "IELTS.org · Guide for test takers (PDF)",
    url: "https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-guide-for-test-takers.pdf"
  },
  teacherGuide: {
    label: "IELTS.org · Teacher's guide (PDF)",
    url: "https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-for-teachers/ielts-teachers-guide.pdf"
  },
  bcMistakes: {
    label: "British Council · Common IELTS preparation mistakes",
    url: "https://www.ielts.ca/blogs/ielts-preparation-common-mistakes/"
  },
  idpTips: {
    label: "IDP · IELTS test preparation materials and tips",
    url: "https://www.idp.com/thailand/blog/ielts-tips/?lang=en"
  },
  bcComputer: {
    label: "British Council · IELTS on computer",
    url: "https://takeielts.britishcouncil.org/what-is-ielts/how-it-works/test-modes/ielts-on-computer"
  },
  bcFamiliar: {
    label: "British Council · Free IELTS on computer familiarisation test",
    url: "https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test"
  },
  delivery: {
    label: "IELTS.org · Updates to IELTS test delivery",
    url: "https://ielts.org/news-and-insights/updates-to-ielts-test-delivery"
  },
  bcAssessment: {
    label: "British Council · How is IELTS assessed",
    url: "https://takeielts.britishcouncil.org/results/how-is-ielts-assessed"
  },
  xhsMap: {
    label: "小红书公开帖 · 听力地图题（经验，非官方）",
    url: "https://www.xiaohongshu.com/discovery/item/68ce80e2000000001301d5a2"
  },
  xhsListening: {
    label: "小红书公开帖 · 听力读题经验（经验，非官方）",
    url: "https://www.xiaohongshu.com/discovery/item/69c558b4000000002302696f"
  },
  xhsMatching: {
    label: "小红书公开帖 · 阅读匹配题顺序（经验，非官方）",
    url: "https://www.xiaohongshu.com/discovery/item/699fbc6a000000002202ea1d"
  },
  xhsTfng: {
    label: "小红书公开帖 · 阅读判断题（经验，非官方）",
    url: "https://www.xiaohongshu.com/discovery/item/68fb332e00000000040106c6"
  },
  xhsSpeaking: {
    label: "小红书公开帖 · 口语 Part 2 串题（经验，非官方）",
    url: "https://www.xiaohongshu.com/discovery/item/67af3a8e00000000290170aa"
  }
};

export const STRATEGY_GROUPS = [
  {
    id: "general", label: "考试通用", kicker: "GENERAL STRATEGY", icon: "compass",
    intro: "先把考试规则、时间分配和复盘方式管住，单项技巧才有意义。",
    sources: ["bcHow", "bcDay", "ieltsGuide"]
  },
  {
    id: "computer", label: "机考现场", kicker: "IELTS ON COMPUTER", icon: "clipboard",
    intro: "你的场次是机考，下面这些界面和图输入习惯要提前练。",
    sources: ["bcComputer", "bcFamiliar", "delivery"]
  },
  {
    id: "listening", label: "听力", kicker: "LISTENING", icon: "headphones",
    intro: "录音只放一遍；预读、跟题号和拼写检查，是听力的三大得分点。",
    sources: ["ieltsGuide", "teacherGuide", "idpTips", "xhsMap", "xhsListening"]
  },
  {
    id: "reading", label: "阅读", kicker: "READING", icon: "book",
    intro: "阅读考的是定位、判断和取舍，不是逐字翻译整篇文章。",
    sources: ["ieltsGuide", "bcMistakes", "idpTips", "xhsMatching", "xhsTfng"]
  },
  {
    id: "writing", label: "写作", kicker: "WRITING", icon: "pen",
    intro: "Task 2 定分数，Task 1 也不能丢；先规划再写，最后留时间检查。",
    sources: ["teacherGuide", "bcMistakes", "bcAssessment"]
  },
  {
    id: "speaking", label: "口语", kicker: "SPEAKING", icon: "mic",
    intro: "真实交流、展开观点和逻辑，比背一段答案更重要。",
    sources: ["teacherGuide", "idpTips", "bcAssessment", "xhsSpeaking"]
  }
];

export const STRATEGIES = [
  // ---------- general ----------
  {
    id: "gen-1", group: "general", title: "先看清考试节奏",
    body: "听力约 30 分钟，阅读、写作各 60 分钟，口语 11–14 分钟；机考听力没有纸笔考的 10 分钟转写，边听边输入，具体检查时间以考点当天说明为准。"
  },
  {
    id: "gen-2", group: "general", title: "先读指令，再作答",
    body: "先确认题型和字数要求：TRUE/FALSE/NOT GIVEN、YES/NO/NOT GIVEN、ONE WORD AND/OR A NUMBER 都不能混；按题目问的写。"
  },
  {
    id: "gen-3", group: "general", title: "会做的题先拿分",
    body: "遇到卡题先标记、先跳过，保证后面会做的题有时间；不要用一道题拖垮一整篇。"
  },
  {
    id: "gen-4", group: "general", title: "错题只记一条错因",
    body: "每道错题只写一个原因：没听出、定位错、逻辑错、拼写/语法错；第二天只重做同类。"
  },
  {
    id: "gen-5", group: "general", title: "每周一次真实节奏",
    body: "每周至少一次在计时条件下做完整一套；做完整套立刻复盘，不急着开下一套。"
  },
  {
    id: "gen-6", group: "general", title: "考试当天只求稳",
    body: "按通知提前到考点，证件与报名一致，前一晚睡够；状态稳定比临时多刷一套题更重要。"
  },
  // ---------- computer ----------
  {
    id: "comp-1", group: "computer", title: "先做官方机考熟悉测试",
    body: "在正式界面里试耳机、计时、屏幕滚动和笔记功能；熟悉界面能减少考试当天的操作失误。"
  },
  {
    id: "comp-2", group: "computer", title: "听力：边听边输入",
    body: "机考没有纸笔的 10 分钟转写，录音结束后通常只剩很短的检查时间（以现场说明为准）；答案不要留到最后再填。"
  },
  {
    id: "comp-3", group: "computer", title: "写作：练打字和字数",
    body: "直接用键盘练 Task 1/2，熟悉屏幕上的字数和计时；打字速度会直接影响你有没有时间检查。"
  },
  {
    id: "comp-4", group: "computer", title: "用标记功能管住时间",
    body: "不确定的题先标记，别被一题拖住；最后用剩余时间回看标记题。"
  },
  {
    id: "comp-5", group: "computer", title: "拼写和格式要在屏幕上检查",
    body: "机考同样检查拼写、大小写、单复数和标点；阅读和听力填空尤其容易因为输入细节丢分。"
  },
  {
    id: "comp-6", group: "computer", title: "设备有问题立刻举手",
    body: "试音时确认音量和耳机；正式考试中设备异常要马上示意监考，不要自己硬撑。"
  },
  // ---------- listening ----------
  {
    id: "lis-1", group: "listening", title: "预读，先猜答案类型",
    body: "播放前先看空格前后的词，判断要填数字、日期、地点、人名还是名词；预判能让你在录音里抓关键词。"
  },
  {
    id: "lis-2", group: "listening", title: "等同义替换，不等原词",
    body: "题干说 arrive，录音可能说 get there；答案经常换词或换句式，听到意思就要准备写。"
  },
  {
    id: "lis-3", group: "listening", title: "跟题号走，错过就放",
    body: "一题没听到就立刻移到下一题；不要因为回想上一题而连续漏掉后面两题。"
  },
  {
    id: "lis-4", group: "listening", title: "抓转折和纠正",
    body: "but / however / actually / sorry 后面经常是最终答案或改写；听到纠正，立刻改答案。"
  },
  {
    id: "lis-5", group: "listening", title: "拼写和格式也计分",
    body: "单复数、大小写、数字/日期格式和字数限制都要检查；拼错、超字数都算错。"
  },
  {
    id: "lis-6", group: "listening", title: "平时就练不同口音",
    body: "雅思录音有英、澳、新、北美等口音且只播一次；用不同口音的音频练习，别只适应一个发音。"
  },
  {
    id: "lis-7", tags: ["map"], group: "listening", fieldNote: true, title: "地图题：先钉住起点再听",
    body: "读到地图题，先找 entrance / reception / main entrance 等起点，标出 N/E/S/W；提前数几条路、几个拐角，听到 go past / opposite / on your left 时用手指跟着走。"
  },
  {
    id: "lis-8", tags: ["numbers"], group: "listening", fieldNote: true, title: "大写、数字、日期先圈出来",
    body: "专有名词、数字、日期和地名在录音里通常比较好定位；提前圈出并预判词性，但不要认定它们一定不替换，仍要听完整句子。"
  },
  // ---------- reading ----------
  {
    id: "rea-1", group: "reading", title: "先读题目，再扫原文",
    body: "先读题干、圈定位词，再回文章扫读；不需要先通读全文，先抓每段主旨更重要。"
  },
  {
    id: "rea-2", group: "reading", title: "找同义替换，不找原词",
    body: "题干和原文很少复用原词；把题干里的词换成近义表达再定位。"
  },
  {
    id: "rea-3", tags: ["tfng"], group: "reading", title: "分清 FALSE 和 NOT GIVEN",
    body: "FALSE 是原文与题干矛盾；NOT GIVEN 是原文没给出相关信息。只用原文判断，不用常识补空。"
  },
  {
    id: "rea-4", group: "reading", title: "三篇都要留时间",
    body: "60 分钟三篇文章，建议每篇约 20 分钟；一篇里卡住就标记跳过，先拿后面的分。"
  },
  {
    id: "rea-5", group: "reading", title: "长难句先抓主干",
    body: "先找主语和谓语，再看修饰成分；如果一句话不影响答题，可以先跳过。"
  },
  {
    id: "rea-6", group: "reading", title: "不确定也要填",
    body: "每道题都要提交答案，最后留 2–3 分钟检查有没有漏题、拼写和大小写错误。"
  },
  {
    id: "rea-7", tags: ["matching"], group: "reading", fieldNote: true, title: "匹配题放到后面做",
    body: "Matching headings / matching information 通常不按文章顺序，先做选择题、填空题或 T/F/NG；等文章脉络熟了再回头匹配，定位会快很多。"
  },
  {
    id: "rea-8", tags: ["tfng"], group: "reading", fieldNote: true, title: "判断题盯范围、比较和因果",
    body: "判断题重点核对原文的范围、比较对象和因果是否被改写；不要用“出现 may / likely 就选 T”这类口诀，最后只看原文证据。"
  },
  // ---------- writing ----------
  {
    id: "wri-1", group: "writing", title: "先分析题目再动笔",
    body: "花 2–3 分钟确认题目问什么、要回答哪些点、该用什么结构；先列提纲再写。"
  },
  {
    id: "wri-2", group: "writing", title: "时间：Task 1 20，Task 2 40",
    body: "Task 2 的分数权重更大；建议 Task 1 约 20 分钟、Task 2 约 40 分钟，别把顺序写反。"
  },
  {
    id: "wri-3", tags: ["task1"], group: "writing", title: "Task 1 一定要有 overview",
    body: "线图、柱图、饼图、地图先写总体趋势或主要对比；没有 overview，Task Achievement 会被扣。"
  },
  {
    id: "wri-4", tags: ["task2"], group: "writing", title: "Task 2 要有清楚立场",
    body: "开头就回应题目；每个主体段一个中心论点，后面用原因、例子或结果展开。"
  },
  {
    id: "wri-5", group: "writing", title: "少背模板，回答问题",
    body: "整段模板容易答非所问、重复和空泛；用自己的例子和具体内容支撑观点。"
  },
  {
    id: "wri-6", group: "writing", title: "留 2–3 分钟检查",
    body: "检查主谓一致、单复数、时态、拼写、标点和词数；先把低级错误清掉。"
  },
  // ---------- speaking ----------
  {
    id: "spe-1", group: "speaking", title: "别背整段答案",
    body: "考官听的是真实交流；用关键词和经历自然回答，背出来的答案容易卡顿和不自然。"
  },
  {
    id: "spe-2", tags: ["part1"], group: "speaking", title: "Part 1 用 2–3 句展开",
    body: "先给观点，再补原因或例子；不要只回答 yes / no。"
  },
  {
    id: "spe-3", tags: ["part2"], group: "speaking", title: "Part 2 用关键词撑满",
    body: "1 分钟准备时写关键词，覆盖卡片上的每个提示，再连贯说满 1–2 分钟。"
  },
  {
    id: "spe-4", tags: ["part3"], group: "speaking", title: "Part 3 多比较和推论",
    body: "用比较、因果、让步来展开；不要只给一个例子就停下。"
  },
  {
    id: "spe-5", group: "speaking", title: "清晰比口音更重要",
    body: "先把重音、停顿和句子说完整；录音回听自己的卡顿和含糊处。"
  },
  {
    id: "spe-6", group: "speaking", title: "没听懂就礼貌问",
    body: "听不清可以请考官重复或解释某个词；硬装听懂然后答偏更影响分数。"
  },
  {
    id: "spe-7", tags: ["part2"], group: "speaking", fieldNote: true, title: "Part 2：用 3–4 个真实故事串题",
    body: "按人物、地点、物品、事件各准备一个真实故事骨架，只记关键词；换卡片时调整角度、细节和时间线，不要整段背。先覆盖卡片所有提示，再追求高级表达。"
  }
];

const GROUP_BY_ID = new Map(STRATEGY_GROUPS.map((group) => [group.id, group]));
const TASK_SKILL_TO_GROUP = { L: "listening", R: "reading", W: "writing", S: "speaking" };

function hashString(text) {
  let hash = 0;
  for (const ch of String(text)) hash = (hash * 31 + ch.charCodeAt(0)) % 1000003;
  return Math.abs(hash);
}

function pickByName(list, seed) {
  if (!list.length) return null;
  return list[hashString(seed) % list.length];
}

const FEATURE_RULES = [
  { tag: "task1", pattern: /\bTask\s*1\b/i },
  { tag: "task2", pattern: /\bTask\s*2\b/i },
  { tag: "tfng", pattern: /T\s*\/\s*F\s*\/\s*NG|NOT\s+GIVEN|TRUE\s*\/\s*FALSE/i },
  { tag: "matching", pattern: /段落标题|段落信息|matching\s+(headings|information)/i },
  { tag: "map", pattern: /地图|map/i },
  { tag: "numbers", pattern: /数字|日期|表格|number/i },
  { tag: "part1", pattern: /\bPart\s*1\b/i },
  { tag: "part2", pattern: /\bPart\s*2\b/i },
  { tag: "part3", pattern: /\bPart\s*3\b/i }
];

function featuresOf(tasks = []) {
  const text = tasks.map((task) => task?.title || "").join(" ");
  return new Set(FEATURE_RULES.filter((rule) => rule.pattern.test(text)).map((rule) => rule.tag));
}

function relevantStrategies(list, tasks) {
  const features = featuresOf(tasks);
  const filtered = list.filter((item) => !item.tags || item.tags.every((tag) => features.has(tag)));
  return filtered.length ? filtered : list;
}

export function strategyGroupOf(strategy) {
  return strategy ? GROUP_BY_ID.get(strategy.group) || null : null;
}

export function strategyForTask(task) {
  if (!task || task.type === "booking") return null;
  let group = "general";
  if (["listening", "reading", "writing", "speaking"].includes(task.type)) group = task.type;
  else if (task.type === "mock") group = "computer";
  else if (task.type === "paper") group = TASK_SKILL_TO_GROUP[task.skill] || "general";
  else if (task.type === "article" || task.type === "vocab") group = "general";
  const list = STRATEGIES.filter((item) => item.group === group);
  const fallback = STRATEGIES.filter((item) => item.group === "general");
  return pickByName(relevantStrategies(list.length ? list : fallback, [task]), task.id);
}

export function strategyForDay(day, ability = null) {
  if (!day) return null;
  const dayGroups = new Set((day.tasks || []).map((task) => TASK_SKILL_TO_GROUP[task.skill]).filter(Boolean));
  let pool = relevantStrategies(
    STRATEGIES.filter((item) => item.group === "general" || item.group === "computer" || dayGroups.has(item.group)),
    day.tasks || []
  );
  if (ability?.diagnosticsDone && dayGroups.has(ability.weakest)) {
    const focus = pool.filter((item) => item.group === ability.weakest);
    if (focus.length) pool = focus;
  }
  if (!pool.length) pool = STRATEGIES.filter((item) => item.group === "general");
  return pickByName(pool, `day-${day.day}`);
}
