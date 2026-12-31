// Paper-based benchmark tests. The app provides timing/instructions and records
// scores; the actual Cambridge questions live in the printed book (not copied here).
export const MOCKS = [
  {
    id: "m21-1-lr", kind: "lr", title: "剑桥 21 Test 1：听力 + 阅读", short: "Test 1 · L+R",
    reference: "Cambridge IELTS 21 Academic, Test 1", minutes: 110, scoreFields: ["listeningRaw", "readingRaw"],
    instructions: "先做听力（约 30 分钟，最后留 10 分钟检查拼写），休息 5 分钟，再按 60 分钟做阅读。全程不查词、不看答案；做完再回 App 填分数。"
  },
  {
    id: "m21-1-w", kind: "w", title: "剑桥 21 Test 1：写作", short: "Test 1 · 写作",
    reference: "Cambridge IELTS 21 Academic, Test 1 Writing", minutes: 65, scoreFields: ["writingSelf"],
    instructions: "严格按 20 分钟 Task 1 + 40 分钟 Task 2 完成，写在纸上。写完先自己对照四项标准估一个保守分数；想把作文交给 AI，可在提交后额外粘贴到 AI 老师处。"
  },
  {
    id: "m21-2-lr", kind: "lr", title: "剑桥 21 Test 2：听力 + 阅读", short: "Test 2 · L+R",
    reference: "Cambridge IELTS 21 Academic, Test 2", minutes: 110, scoreFields: ["listeningRaw", "readingRaw"],
    instructions: "按真实考试顺序：听力一遍，然后阅读 60 分钟。不要在 Part 1 卡住；听力答案出现后继续往前，别回头改。"
  },
  {
    id: "m21-2-w", kind: "w", title: "剑桥 21 Test 2：写作", short: "Test 2 · 写作",
    reference: "Cambridge IELTS 21 Academic, Test 2 Writing", minutes: 65, scoreFields: ["writingSelf"],
    instructions: "20 分钟 Task 1 + 40 分钟 Task 2。先写 Task 1 的 overview，再写 Task 2 的立场句；写完后用 5 分钟检查主谓一致、时态和词数。"
  },
  {
    id: "m21-3-lr", kind: "lr", title: "剑桥 21 Test 3：听力 + 阅读", short: "Test 3 · L+R",
    reference: "Cambridge IELTS 21 Academic, Test 3", minutes: 110, scoreFields: ["listeningRaw", "readingRaw"],
    instructions: "这次把听力 Part 3/4 的定位词提前圈好；阅读先做定位快的题，段落匹配题放后面。完成后记录分数与 3 个错因。"
  },
  {
    id: "m21-3-w", kind: "w", title: "剑桥 21 Test 3：写作", short: "Test 3 · 写作",
    reference: "Cambridge IELTS 21 Academic, Test 3 Writing", minutes: 65, scoreFields: ["writingSelf"],
    instructions: "Task 2 至少留 3 分钟检查：审题是否完整？每段有主题句吗？有没有一个具体例子？不要为了高级词牺牲准确性。"
  },
  {
    id: "m21-4-lr", kind: "lr", title: "剑桥 21 Test 4：听力 + 阅读", short: "Test 4 · L+R",
    reference: "Cambridge IELTS 21 Academic, Test 4", minutes: 110, scoreFields: ["listeningRaw", "readingRaw"],
    instructions: "最后一套剑桥 21 全套限时。阅读目标 35 题左右；采用“先易后难”的顺序，不要在 Heading 题上超过 1 分钟。"
  },
  {
    id: "m21-4-w", kind: "w", title: "剑桥 21 Test 4：写作", short: "Test 4 · 写作",
    reference: "Cambridge IELTS 21 Academic, Test 4 Writing", minutes: 65, scoreFields: ["writingSelf"],
    instructions: "把这一套当成正式考试。Task 2 的立场要在开头明确，每个主体段用 Point–Explain–Example；写完后只检查你能稳定控制的三个问题。"
  },
  {
    id: "m20-1-l", kind: "l", title: "剑桥 20 Test 1：听力", short: "剑20 T1 · 听力",
    reference: "Cambridge IELTS 20 Academic, Test 1 Listening", minutes: 60, scoreFields: ["listeningRaw"],
    instructions: "作为额外听力全真：预留 45 分钟做题 + 10–15 分钟复盘。没有时间做整本就只做听力，训练 40 题的耐力。"
  },
  {
    id: "m21-1-full", kind: "full", title: "剑桥 21 Test 1：全真考核（听+读+写）", short: "Test 1 · 全真",
    reference: "Cambridge IELTS 21 Academic, Test 1", minutes: 175,
    scoreFields: ["listeningRaw", "readingRaw", "writingSelf", "speakingSelf"],
    instructions: "第一次全真考核。按正式顺序：听力约 40 分钟 → 阅读 60 分钟 → 写作 60 分钟，中途只在听读之间休息 5 分钟。不查词、不看答案；口语另做旁边的全真口语模考，最后把四项估分都填回来。"
  },
  {
    id: "m21-2-full", kind: "full", title: "剑桥 21 Test 2：全真考核（听+读+写）", short: "Test 2 · 全真",
    reference: "Cambridge IELTS 21 Academic, Test 2", minutes: 175,
    scoreFields: ["listeningRaw", "readingRaw", "writingSelf", "speakingSelf"],
    instructions: "第二次全真考核。严格按考试顺序完成听力、阅读、写作；做完立刻填分，先记 3 个错因，再看答案解析。口语做旁边的全真口语模考。"
  },
  {
    id: "m21-3-full", kind: "full", title: "剑桥 21 Test 3：全真考核（听+读+写）", short: "Test 3 · 全真",
    reference: "Cambridge IELTS 21 Academic, Test 3", minutes: 175,
    scoreFields: ["listeningRaw", "readingRaw", "writingSelf", "speakingSelf"],
    instructions: "第三次全真考核。按真实考试节奏：听力只放一遍，阅读先易后难，写作先写 Task 2。完成后记分数和 3 个最该改的错误；口语做全真口语模考。"
  },
  {
    id: "m21-4-full", kind: "full", title: "剑桥 21 Test 4：全真考核（听+读+写）", short: "Test 4 · 全真",
    reference: "Cambridge IELTS 21 Academic, Test 4", minutes: 175,
    scoreFields: ["listeningRaw", "readingRaw", "writingSelf", "speakingSelf"],
    instructions: "第四次全真考核，也是剑桥 21 的最后一套。按正式考试完成，目标是把听读稳定在训练线，并让写作在 60 分钟内写完。口语做全真口语模考。"
  },
  {
    id: "m20-1-full", kind: "full", title: "剑桥 20 Test 1：终极全真考核（听+读+写）", short: "剑20 T1 · 终极",
    reference: "Cambridge IELTS 20 Academic, Test 1", minutes: 175,
    scoreFields: ["listeningRaw", "readingRaw", "writingSelf", "speakingSelf"],
    instructions: "90 天最后一场全真考核。完全按考场流程：听力 → 阅读 → 写作；口语做全真口语模考。分数只作最后一次校准，考完按错因做最后两天轻量复习。"
  }
];
