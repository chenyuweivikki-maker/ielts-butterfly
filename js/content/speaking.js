// IELTS Speaking practice sets. Original prompts, covering current recurring themes.
export const SPEAKING = [
  {
    id: "s1", part: 1, title: "Work or study", part1Theme: "工作/学习",
    questions: ["Are you working or studying at the moment?", "What do you like most about your job or your studies?", "What would you like to change about it?", "Do you prefer to study alone or with other people?"],
    prepSeconds: 0, speakSeconds: 60,
    guide: "Part 1 每道题用 2–3 句：直接回答 + 一个具体原因/细节 + 一个例子。不要只答 Yes/No，也不要背成小作文。",
    phrases: ["What I enjoy most is...", "The main reason is that...", "For example, last week I...", "If I could change one thing, I'd..."]
  },
  {
    id: "s2", part: 1, title: "Hometown", part1Theme: "家乡",
    questions: ["Where are you from?", "What do you like about your hometown?", "Has your hometown changed much in recent years?", "Would you like to live there in the future?"],
    prepSeconds: 0, speakSeconds: 60,
    guide: "家乡题容易背模板。用 1 个具体的地点/食物/变化代替形容词堆砌；过去 vs 现在时态要清楚。",
    phrases: ["It's a city in the north of...", "It's known for...", "What has changed most is...", "I can imagine living there again if..."]
  },
  {
    id: "s3", part: 1, title: "Technology", part1Theme: "科技",
    questions: ["How often do you use the internet?", "What piece of technology could you not live without?", "Have you ever tried to reduce your screen time?", "How has technology changed the way you learn?"],
    prepSeconds: 0, speakSeconds: 60,
    guide: "科技题避免只说 good/bad。用个人使用场景 + 一个代价（时间、注意力）表现思辨。",
    phrases: ["I'd be lost without...", "I tend to...", "On the one hand... on the other hand...", "It has made it much easier to..."]
  },
  {
    id: "s4", part: 1, title: "Food & cooking", part1Theme: "饮食",
    questions: ["What kind of food do you enjoy?", "Do you prefer eating at home or eating out?", "Have your eating habits changed since you were a child?", "Is cooking an important skill for young people?"],
    prepSeconds: 0, speakSeconds: 60,
    guide: "用具体食物和场景（早餐、家乡菜、外卖）让回答有画面。注意比较结构 compared with...。",
    phrases: ["I'm quite keen on...", "I used to..., but now...", "It's part of my routine to...", "Apart from the taste, it also..."]
  },
  {
    id: "s5", part: 1, title: "Free time", part1Theme: "休闲",
    questions: ["What do you do in your free time?", "Do you prefer relaxing alone or with friends?", "Have your hobbies changed since you were younger?", "How do you balance work and free time?"],
    prepSeconds: 0, speakSeconds: 60,
    guide: "Part 1 不要展开成 Part 3 的长篇。每题 20–30 秒，具体、自然，允许有一点犹豫，但用 fillers 前先尝试改写。",
    phrases: ["I've got into... recently", "It depends on my mood", "I used to spend hours..., but now...", "I try to make time for..."]
  },
  {
    id: "s6", part: 1, title: "Travel", part1Theme: "旅行",
    questions: ["Do you like travelling?", "What kind of places do you prefer to visit?", "Do you prefer to travel alone or with other people?", "What is the most memorable place you have visited?"],
    prepSeconds: 0, speakSeconds: 60,
    guide: "用过去时讲一个具体的 trip，比泛泛说 “I like travelling” 更有区分度。最后加一句感受。",
    phrases: ["I'm drawn to places where...", "What struck me most was...", "I'd rather travel with... because...", "It's somewhere I'd definitely go back to."]
  },
  {
    id: "s7", part: 2, title: "一个影响你的人", part1Theme: "人物",
    cueCard: "Describe a person who has had a positive influence on you.",
    bullets: ["who the person is", "how you know or knew them", "what qualities they have", "and explain why they influenced you"],
    prepSeconds: 60, speakSeconds: 120,
    guide: "Part 2 用“故事线”而不是“形容词清单”：一个具体事件 → 对方做了什么 → 你的变化。最后 10 秒点题。",
    phrases: ["I'd like to talk about...", "What I admire most about them is...", "A moment that stands out is...", "Looking back, their influence..."]
  },
  {
    id: "s8", part: 2, title: "一个想再去的地方", part1Theme: "地点",
    cueCard: "Describe a place you would like to visit again.",
    bullets: ["where it is", "when you went there", "what you did there", "and explain why you would like to go back"],
    prepSeconds: 60, speakSeconds: 120,
    guide: "地点题要有“感官细节”：声音、气味、光线。不要只列景点；讲一个与你有关的小瞬间。",
    phrases: ["It's a small town on the coast", "What I remember most vividly is...", "The atmosphere was...", "I'd love to go back because..."]
  },
  {
    id: "s9", part: 2, title: "一个每天都用的物件", part1Theme: "物件",
    cueCard: "Describe an object you use every day.",
    bullets: ["what the object is", "how long you have had it", "how you use it", "and explain why it is important to you"],
    prepSeconds: 60, speakSeconds: 120,
    guide: "不建议选手机，因为容易落入宏大空话。选一个更具体、更好展开的物件（水杯、耳机、背包、手表），细节更多。",
    phrases: ["It might sound ordinary, but...", "I've had it for about...", "I use it whenever...", "What makes it special is..."]
  },
  {
    id: "s10", part: 2, title: "一次难忘的经历", part1Theme: "事件",
    cueCard: "Describe an experience that you will never forget.",
    bullets: ["what happened", "where and when it happened", "who was with you", "and explain why it is unforgettable"],
    prepSeconds: 60, speakSeconds: 120,
    guide: "讲清楚“起因—经过—转折—结果”。用过去时，加入 1–2 个直接引语或感受，让故事生动。",
    phrases: ["It all started when...", "At first..., but then...", "What made it unforgettable was...", "In the end..."]
  },
  {
    id: "s11", part: 2, title: "一次解决问题", part1Theme: "经历",
    cueCard: "Describe a time when you solved a difficult problem.",
    bullets: ["what the problem was", "how you found out about it", "what you did to solve it", "and explain what you learned"],
    prepSeconds: 60, speakSeconds: 120,
    guide: "problem-solving 题要展示思考过程：你当时有哪些选择、为何选这个、结果如何。不要只讲“最后成功了”。",
    phrases: ["The problem arose when...", "I weighed up a couple of options", "I decided to...", "In hindsight, I should have..."]
  },
  {
    id: "s12", part: 2, title: "一个未来计划", part1Theme: "计划",
    cueCard: "Describe a plan you have for the future.",
    bullets: ["what the plan is", "when you first thought of it", "what you need to do to achieve it", "and explain how you feel about it"],
    prepSeconds: 60, speakSeconds: 120,
    guide: "计划题不要只说 “I want to travel”. 给时间线、准备步骤和可能障碍；表达期待与担心，更像真实口语。",
    phrases: ["My long-term plan is to...", "I've been thinking about it since...", "Another thing I need to sort out is...", "I'm both excited and a bit nervous about..."]
  },
  {
    id: "s13", part: 2, title: "一件有用的科技产品", part1Theme: "科技",
    cueCard: "Describe a piece of technology that you find useful.",
    bullets: ["what it is", "when you started using it", "what you use it for", "and explain why you find it useful"],
    prepSeconds: 60, speakSeconds: 120,
    guide: "不要堆砌功能，选一个真实场景：它帮你解决什么问题？有没有让你过度依赖？加一点反面让回答更成熟。",
    phrases: ["It's a... that I use mainly for...", "It saves me a great deal of...", "The feature I rely on most is...", "The downside is that..."]
  },
  {
    id: "s14", part: 2, title: "最近的一个改变", part1Theme: "变化",
    cueCard: "Describe a change that has happened in your life recently.",
    bullets: ["what the change was", "why it happened", "how it has affected you", "and explain how you feel about it"],
    prepSeconds: 60, speakSeconds: 120,
    guide: "变化题最容易空泛。用 before/after 对比一个具体日常：睡眠、通勤、学习方式、社交。",
    phrases: ["Compared with a few months ago...", "The main difference is that...", "It took me a while to adjust to...", "On balance, I'd say it's been..."]
  },
  {
    id: "s15", part: 2, title: "一本影响你的书/文章", part1Theme: "阅读",
    cueCard: "Describe a book or article that has had an impact on you.",
    bullets: ["what it was", "when you read it", "what it was about", "and explain why it had an impact on you"],
    prepSeconds: 60, speakSeconds: 120,
    guide: "不要复述整本书。抓住一个观点/一个人物 + 它如何改变你的想法或行动。用 1 句准确的主题句。",
    phrases: ["The book that comes to mind is...", "What struck me was the idea that...", "It challenged my assumption that...", "Since reading it, I've..."]
  },
  {
    id: "s16", part: 2, title: "想学的一项技能", part1Theme: "技能",
    cueCard: "Describe a skill you would like to learn in the future.",
    bullets: ["what the skill is", "how you became interested in it", "how you could learn it", "and explain why you want to learn it"],
    prepSeconds: 60, speakSeconds: 120,
    guide: "技能题可以展示具体学习路径和障碍，不要只写“它很有用”。用 because / so that / the challenge is... 连接。",
    phrases: ["I've always wanted to learn how to...", "I first got interested when...", "The biggest challenge would be...", "Once I've mastered it, I'd like to..."]
  },
  {
    id: "s17", part: 3, title: "科技与教育", part1Theme: "科技与教育",
    questions: ["How has technology changed the way people learn?", "Do you think online courses can replace face-to-face classes?", "What risks does AI pose to education?", "Should schools teach students how to use AI responsibly?", "How might education change in the next 20 years?"],
    prepSeconds: 0, speakSeconds: 90,
    guide: "Part 3 先给观点，再解释，再举例。用让步句提升深度：Admittedly..., but...；避免三个词的回答。",
    phrases: ["There's no doubt that...", "It can be a double-edged sword", "Admittedly..., but...", "From a practical point of view...", "That depends very much on..."]
  },
  {
    id: "s18", part: 3, title: "工作与休闲", part1Theme: "工作与生活",
    questions: ["Why do some people work long hours?", "Do you think a shorter working week would be good for society?", "How has remote work changed family life?", "Should employers be responsible for employees' work-life balance?", "What makes a job satisfying?"],
    prepSeconds: 0, speakSeconds: 90,
    guide: "工作类 Part 3 常用“个人选择 vs 结构原因”的对比。不要把所有问题都归咎于个人不努力。",
    phrases: ["It's often driven by...", "This puts pressure on...", "On balance, I'd argue that...", "From an employer's perspective...", "It's not simply a matter of personal choice"]
  },
  {
    id: "s19", part: 3, title: "城市与环境", part1Theme: "城市与环境",
    questions: ["What are the main environmental problems in cities?", "Who should be responsible for reducing pollution: individuals or governments?", "How can cities be made cooler in summer?", "Do you think people should be paid to recycle?", "Will cities become more or less attractive in the future?"],
    prepSeconds: 0, speakSeconds: 90,
    guide: "环境题要区分 individual / government / business 三层责任，比“大家都应该努力”更有内容。",
    phrases: ["The responsibility should be shared, but...", "Individuals can only do so much unless...", "A more effective measure would be...", "There's a trade-off between...", "In the long run..."]
  },
  {
    id: "s20", part: 3, title: "媒体与广告", part1Theme: "媒体与广告",
    questions: ["How do advertisements influence people's choices?", "Should advertising to children be restricted?", "Why do some people distrust the news media?", "How can people judge whether online information is reliable?", "What role should governments play in regulating social media?"],
    prepSeconds: 0, speakSeconds: 90,
    guide: "媒体题可以讨论 attention economy、misinformation、regulation vs free speech。用具体的例子，不要空喊口号。",
    phrases: ["It shapes people's preferences in subtle ways", "There's a strong case for restricting...", "It's a question of where to draw the line", "False or misleading content spreads because...", "Regulation needs to be proportionate"]
  },
  {
    id: "s21", part: 3, title: "犯罪与惩罚", part1Theme: "犯罪与惩罚",
    questions: ["Why do some people commit crimes?", "Should punishment or rehabilitation be the main aim of prisons?", "How can communities prevent crime?", "Should young offenders be treated differently from adults?", "Do you think CCTV cameras reduce crime?"],
    prepSeconds: 0, speakSeconds: 90,
    guide: "犯罪题要平衡公共安全与改造。避免 absolute 语言（all criminals, never）；用 some offenders / in serious cases。",
    phrases: ["There are several underlying causes", "Punishment may deter some people, but...", "Rehabilitation reduces the risk of reoffending", "It's a balance between...", "For minor offences..."]
  },
  {
    id: "s22", part: 3, title: "全球化与文化", part1Theme: "全球化与文化",
    questions: ["What are the effects of globalisation on local cultures?", "Should governments protect traditional crafts and languages?", "Do you think tourism helps or harms local culture?", "Has globalisation made the world too similar?", "What role should schools play in preserving culture?"],
    prepSeconds: 0, speakSeconds: 90,
    guide: "文化题少用“文化入侵”这类大词，多用 exchange / adaptation / commercialisation / preservation 这些具体概念。",
    phrases: ["It's a complex mix of...", "There's a risk of cultural homogenisation", "Exchange can also enrich local traditions", "The key is whether local communities have a say", "Schools can..."]
  },
  {
    id: "s23", part: 3, title: "健康与现代生活", part1Theme: "健康",
    questions: ["Why are lifestyle diseases increasing?", "Should governments regulate unhealthy food and drink?", "How important is mental health education?", "Do fitness apps do more harm than good?", "What is the best way to encourage people to exercise?"],
    prepSeconds: 0, speakSeconds: 90,
    guide: "健康题避免只谈“个人自律”。把环境、食品工业、工作压力、公共服务都纳入。",
    phrases: ["It's a combination of individual behaviour and structural factors", "An unhealthy environment makes it hard to...", "Rather than banning..., it might be better to...", "Prevention is generally cheaper than treatment", "There's a stigma around..."]
  },
  {
    id: "s24", part: 3, title: "教育与职业", part1Theme: "教育与职业",
    questions: ["How well do schools prepare young people for work?", "Should universities focus more on practical skills?", "What skills will be most important in the future?", "Is it better to choose a career based on interest or salary?", "How common is lifelong learning in your country?"],
    prepSeconds: 0, speakSeconds: 90,
    guide: "教育与职业题适合用 “短期 vs 长期” 结构：起薪/稳定 vs 兴趣/成长；然后给条件。",
    phrases: ["Schools tend to focus on exams rather than...", "A degree is no longer a guarantee of...", "Employers increasingly look for...", "There's a trade-off between...", "It's becoming more common to..."]
  }
  ,
  {
    id: "s25", part: 0, full: true, title: "全真口语模考 1", part1Theme: "全真模考",
    part1Questions: ["Are you working or studying at the moment?", "What do you like most about your job or studies?", "Where are you from?", "What do you do in your free time?", "Do you enjoy travelling?"],
    cueCard: "Describe a person who has had a positive influence on you.",
    bullets: ["who the person is", "how you know or knew them", "what qualities they have", "and explain why they influenced you"],
    part3Questions: ["How important is education for success?", "Do schools prepare young people well for work?", "Should universities focus more on practical skills?", "What skills will be most important in the future?", "Is lifelong learning common in your country?"],
    prepSeconds: 0, speakSeconds: 600,
    guide: "按 Part 1 → Part 2 → Part 3 顺序完成。Part 1 每题 2–3 句；Part 2 自己计时 1 分钟准备、2 分钟回答；Part 3 每题 30–45 秒，至少给两个理由或两边看法。全程可以分段录音，最后把完整回答转写后提交。",
    phrases: ["What I enjoy most is...", "I'd like to talk about...", "A moment that stands out is...", "There's a trade-off between...", "Employers increasingly look for..."]
  },
  {
    id: "s26", part: 0, full: true, title: "全真口语模考 2", part1Theme: "全真模考",
    part1Questions: ["Do you like travelling?", "What kind of places do you prefer to visit?", "How often do you use the internet?", "What technology could you not live without?", "What kind of food do you enjoy?"],
    cueCard: "Describe a place you would like to visit again.",
    bullets: ["where it is", "when you went there", "what you did there", "and explain why you would like to go back"],
    part3Questions: ["What are the effects of globalisation on local cultures?", "Should governments protect traditional crafts and languages?", "Do you think tourism helps or harms local culture?", "Has globalisation made the world too similar?", "What role should schools play in preserving culture?"],
    prepSeconds: 0, speakSeconds: 600,
    guide: "按完整口语考试顺序完成。Part 2 用具体地点和感官细节，不要只列景点；Part 3 用 exchange / adaptation / preservation 这类具体词，少用空泛大词。",
    phrases: ["I'm drawn to places where...", "What I remember most vividly is...", "It's a complex mix of...", "There's a risk of cultural homogenisation", "The key is whether local communities have a say"]
  },
  {
    id: "s27", part: 0, full: true, title: "全真口语模考 3", part1Theme: "全真模考",
    part1Questions: ["What do you do in your free time?", "Do you prefer relaxing alone or with friends?", "Have your hobbies changed since you were younger?", "What is the most memorable place you have visited?", "Do you prefer eating at home or eating out?"],
    cueCard: "Describe an experience that you will never forget.",
    bullets: ["what happened", "where and when it happened", "who was with you", "and explain why it is unforgettable"],
    part3Questions: ["Why are lifestyle diseases increasing?", "Should governments regulate unhealthy food and drink?", "How important is mental health education?", "Do fitness apps do more harm than good?", "What is the best way to encourage people to exercise?"],
    prepSeconds: 0, speakSeconds: 600,
    guide: "按完整口语考试顺序完成。Part 2 讲清起因—经过—转折—结果；Part 3 的人体健康题不要只讲个人自律，要把环境、食品工业和公共政策纳入。",
    phrases: ["It all started when...", "What made it unforgettable was...", "It's a combination of individual behaviour and structural factors", "An unhealthy environment makes it hard to...", "Prevention is generally cheaper than treatment"]
  },
  {
    id: "s28", part: 0, full: true, title: "全真口语模考 4", part1Theme: "全真模考",
    part1Questions: ["What do you like about your hometown?", "Has your hometown changed much in recent years?", "What piece of technology do you use every day?", "What kind of food is popular in your country?", "Do you prefer relaxing alone or with friends?"],
    cueCard: "Describe an object you use every day.",
    bullets: ["what the object is", "how long you have had it", "how you use it", "and explain why it is important to you"],
    part3Questions: ["Does advertising make people buy things they do not need?", "How has social media changed the way people communicate?", "Should there be limits on advertising to children?", "What are the effects of globalisation on local cultures?", "Should governments protect traditional crafts and languages?"],
    prepSeconds: 0, speakSeconds: 600,
    guide: "按完整口语考试顺序完成。Part 2 选一个具体的普通物件，讲一个使用场景；Part 3 媒体题把消费者、企业和监管都说到，不要只说 good/bad。",
    phrases: ["It might sound ordinary, but...", "I use it whenever...", "What makes it special is...", "There's a risk of cultural homogenisation", "The key is whether local communities have a say"]
  },
  {
    id: "s29", part: 0, full: true, title: "全真口语模考 5", part1Theme: "全真模考",
    part1Questions: ["Are you working or studying at the moment?", "Would you like to live in your hometown in the future?", "How often do you use the internet?", "What kind of places do you prefer to visit?", "What is a skill you would like to learn?"],
    cueCard: "Describe a skill you would like to learn.",
    bullets: ["what the skill is", "when you first became interested in it", "how you would learn it", "and explain why this skill is important to you"],
    part3Questions: ["How well do schools prepare young people for work?", "Should universities focus more on practical skills?", "What skills will be most important in the future?", "Is it better to choose a career based on interest or salary?", "How common is lifelong learning in your country?"],
    prepSeconds: 0, speakSeconds: 600,
    guide: "最后一场全真口语模考。按 Part 1 → Part 2 → Part 3 完整做完；Part 3 用“短期 vs 长期”结构，最后给条件或平衡方案。把语速、停顿和眼神稳住。",
    phrases: ["I've always wanted to learn...", "What I admire most about it is...", "Schools tend to focus on exams rather than...", "There's a trade-off between...", "It's becoming more common to..."]
  }
];
