// IELTS on computer test-day flow and practice answer-sheet metadata.
// Facts are paraphrased from official IELTS / IDP China / British Council material.
export const EXAM_SOURCES = {
  bcTestDay: {
    label: "British Council · IELTS test day advice",
    url: "https://takeielts.britishcouncil.org/what-is-ielts/test-day-advice"
  },
  idpChinaDay: {
    label: "IDP 中国 · 雅思考试当日",
    url: "https://www.idpielts.cn/about/test-day"
  },
  idpChinaFaq: {
    label: "IDP 中国 · 常见问题",
    url: "https://www.idpielts.cn/common-questions"
  },
  idpChinaFormat: {
    label: "IDP 中国 · 了解雅思机考",
    url: "https://www.idpielts.cn/about/ielts-test-format/computer-based-ielts"
  },
  idpChinaOperation: {
    label: "IDP 中国 · 机考操作指南",
    url: "https://www.idpielts.cn/operation-guide"
  },
  idpFaq: {
    label: "IDP · IELTS test-day FAQs",
    url: "https://ielts.idp.com/ielts-community?page=24"
  },
  ieltsGuide: {
    label: "IELTS.org · Guide for test takers (PDF)",
    url: "https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-guide-for-test-takers.pdf"
  },
  bcFamiliar: {
    label: "British Council · Free IELTS on computer familiarisation test",
    url: "https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test"
  },
  idpFamiliar: {
    label: "IDP · IELTS computer familiarisation tests",
    url: "https://ielts.com.au/australia/prepare/ielts-familiarisation-tests"
  },
  sampleQuestions: {
    label: "IELTS.org · Official sample test questions",
    url: "https://ielts.org/take-a-test/preparation-resources/sample-test-questions"
  },
  listeningAnswers: {
    label: "官方机考 Familiarisation · Listening answers (PDF)",
    url: "https://assets.ctfassets.net/unrdeg6se4ke/8gOk8aDHMcnNLLxthyKt0/36be49c5e37d33f8b70606d0bd2af1d7/IELTS_familiarisation_test_Listening_answers.pdf"
  },
  readingAnswers: {
    label: "官方机考 Familiarisation · Reading answers (PDF)",
    url: "https://assets.ctfassets.net/unrdeg6se4ke/2ggjbjdFDSU7xXTp7Eqxjp/ef3ce074fbb5d9e47db8ee4b3ad45cb0/IELTS_familiarisation_test_Reading_answers.pdf"
  },
  writingAnswers: {
    label: "官方写作样例 · Band scores & examiner comments (PDF)",
    url: "https://assets.ctfassets.net/unrdeg6se4ke/5HriSrl6WCt0JgMIa8YZpb/bf8a1e93aa99d70b5634c6c5db265d10/ielts-academic-writing-example-responses-to-parts-1-and-2-with-band-scores-and-examiner-comments.pdf"
  }
};

export const EXAM_KEYS = [
  { icon: "headphones", label: "听力", value: "约 30 分钟", note: "4 个 Part · 40 题 · 录音只放一遍" },
  { icon: "book", label: "阅读", value: "60 分钟", note: "3 篇 · 40 题 · 没有额外转写时间" },
  { icon: "pen", label: "写作", value: "60 分钟", note: "Task 1 + Task 2 · 建议 20 / 40 分钟" },
  { icon: "mic", label: "口语", value: "11–14 分钟", note: "Part 1–3 · 可能不在笔试当天" }
];

export const EXAM_FLOW = [
  {
    id: "before", step: "01", kicker: "BEFORE TEST DAY", title: "考前：确认准考证、证件和到达时间",
    bullets: [
      "IDP 中国：听读写考试日期前 2 天，可登录官网个人中心打印准考证，核对日期、时间、考点和口试安排。",
      "带报名时使用的同一张证件原件；姓名、号码要与报名一致。",
      "IDP 中国下午场 14:00：请在 13:00 到达考点，13:40 后不允许入场。上午场 8:00 到，8:40 后不允许入场。",
      "只带证件和去标签的透明饮用水；手机、手表、首饰等按要求存放。提前看一遍机考操作指南视频。"
    ],
    sources: ["idpChinaDay", "idpChinaOperation"]
  },
  {
    id: "arrive", step: "02", kicker: "CHECK-IN", title: "到场：存包、签到、身份核验",
    bullets: [
      "按现场指引存放个人物品、安检、签到和核验证件；工作人员可能拍照或采集生物信息。",
      "迟到考生通常不能入场，也不得转考、退考；已完成的科目成绩可能被取消。",
      "听读写通常在一天内按听力、阅读、写作进行；口语可能在同一天或前后日期，以准考证和邮件为准。",
      "考试中不能自行关机、重启或触碰设备；遇到屏幕、耳机、键盘问题立刻举手。"
    ],
    sources: ["idpChinaDay", "idpChinaFaq"]
  },
  {
    id: "start", step: "03", kicker: "LOGGING IN", title: "入座：登录、试音、看操作视频",
    bullets: [
      "监考发登录信息表；按提示输入信息登录，开始前会播放考试指导视频。",
      "界面有 Highlight / Note，屏幕上方显示剩余时间；写作环节会自动统计字数。",
      "戴耳机试音，按自己的习惯调节音量、字体大小和屏幕颜色；有问题当场举手。",
      "不能提前交卷离场；听力期间不能使用洗手间，阅读和写作有单独规则。"
    ],
    sources: ["idpChinaDay", "idpChinaOperation"]
  },
  {
    id: "listening", step: "04", kicker: "LISTENING", title: "听力：边听边输入，没有 10 分钟转写",
    bullets: [
      "约 30 分钟，4 个 Part、40 题；录音只放一遍，不能暂停。",
      "机考没有纸笔考的 10 分钟转写时间；答案要边听边输入。",
      "读完题先预判答案类型；一题没听到就立刻跟下一题，不要回头纠结。",
      "听力期间不能使用洗手间；录音结束只有很短的检查时间（以现场说明为准）。"
    ],
    sources: ["idpChinaDay", "idpFaq", "ieltsGuide"]
  },
  {
    id: "reading", step: "05", kicker: "READING", title: "阅读：60 分钟，屏幕定位和标记",
    bullets: [
      "3 篇文章、40 题；答案直接填入屏幕，没有额外转写时间。",
      "可以用 Highlight / Note、滚动文章和回看题号；不要通读全文再做题。",
      "先做能定位的题，匹配类难题先标记，最后回看。",
      "建议每篇约 20 分钟；阅读和写作结束前 10 分钟不能使用洗手间。"
    ],
    sources: ["idpChinaDay", "ieltsGuide"]
  },
  {
    id: "writing", step: "06", kicker: "WRITING", title: "写作：60 分钟，键盘输入",
    bullets: [
      "Task 1 建议约 20 分钟，Task 2 建议约 40 分钟；Task 2 权重更大。",
      "系统会自动显示字数；先把两篇都写完，再回头检查。",
      "你的机考场次通常直接在电脑上输入；如确认信息选了 Writing on Paper，按考点要求手写。",
      "留 2–3 分钟检查拼写、单复数、时态、字数和大写；不能提前交卷。"
    ],
    sources: ["idpChinaDay", "ieltsGuide"]
  },
  {
    id: "speaking", step: "07", kicker: "SPEAKING", title: "口语：11–14 分钟，通常安排在同一天",
    bullets: [
      "Part 1 日常问答、Part 2 卡片陈述、Part 3 深入讨论。",
      "IDP 中国通常安排在听读写当天；也可能在前后一周内，以准考证/邮件为准。",
      "IDP 中国要求：口试开考前 40 分钟开始签到，开考前 15 分钟未到视为迟到。",
      "全程戴耳机，由工作人员协助登录/调试；可能是面对面，也可能是视频考试。"
    ],
    sources: ["idpChinaDay", "idpChinaFaq", "ieltsGuide"]
  },
  {
    id: "after", step: "08", kicker: "AFTER THE TEST", title: "结束后：离场、查成绩",
    bullets: [
      "按监考指示有序离场，带好证件和随身物品；不要在考场附近讨论题目。",
      "IDP 中国：机考成绩通常在考后 3–5 天发布；具体以 IDP 官网/邮件/短信为准。",
      "成绩出来后保存成绩单/TRF，并核对姓名、证件号和考试类型。",
      "如遇技术问题，按现场监考指引处理；对考试有异议，务必在离开考点前按官方流程提出。"
    ],
    sources: ["idpChinaFormat", "idpChinaFaq"]
  }
];

export const ANSWER_GROUPS = {
  listening: [
    { label: "Part 1 · Questions 1–10", from: 1, to: 10 },
    { label: "Part 2 · Questions 11–20", from: 11, to: 20 },
    { label: "Part 3 · Questions 21–30", from: 21, to: 30 },
    { label: "Part 4 · Questions 31–40", from: 31, to: 40 }
  ],
  reading: [
    { label: "Questions 1–10", from: 1, to: 10 },
    { label: "Questions 11–20", from: 11, to: 20 },
    { label: "Questions 21–30", from: 21, to: 30 },
    { label: "Questions 31–40", from: 31, to: 40 }
  ]
};

export const OFFICIAL_ANSWERS = [
  {
    label: "机考 Familiarisation · 听力答案",
    url: EXAM_SOURCES.listeningAnswers.url
  },
  {
    label: "机考 Familiarisation · 阅读答案",
    url: EXAM_SOURCES.readingAnswers.url
  },
  {
    label: "写作 Task 1 & 2 官方样例、Band 分和考官评语",
    url: EXAM_SOURCES.writingAnswers.url
  },
  {
    label: "IELTS 官方样题与答案页",
    url: EXAM_SOURCES.sampleQuestions.url
  }
];
