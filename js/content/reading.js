// Original IELTS-style academic reading practice. These passages are written for
// this app and are not past exam papers. Full authentic tests live in Cambridge 21/20.
export const READING = [
  {
    id: "r1",
    title: "The quiet revolution in urban cooling",
    theme: "城市与气候",
    band: "7.0–8.0",
    minutes: 20,
    strategy: "T/F/NG 先定位再判断：原文同义改写 → TRUE；与原文矛盾 → FALSE；原文没有足够信息 → NOT GIVEN。不要用常识补空。",
    glossary: [
      { word: "urban heat island", meaning: "城市热岛" },
      { word: "evapotranspiration", meaning: "蒸腾作用" },
      { word: "albedo", meaning: "反射率" },
      { word: "runoff", meaning: "地表径流" }
    ],
    passage: [
      { label: "A", text: "Cities are usually warmer than the countryside around them. Dark roofs and asphalt absorb sunlight during the day and release it slowly at night, while trees and open soil are often scarce. Vehicles and air-conditioning units add more heat. The result is the urban heat island effect, and it can make a summer heatwave dangerous, especially for older people and those living in poorly insulated housing. As heatwaves become more frequent, city planners are looking for cooling measures that are affordable, practical and fair." },
      { label: "B", text: "Trees are the most familiar solution. A mature tree provides shade, and its leaves also release water vapour through evapotranspiration. Together, these processes can make a street feel several degrees cooler. Yet planting trees is not equally effective everywhere. In arid cities, watering young trees can be expensive and may compete with other uses of water. Species must suit the local climate, and roots can damage pavements or pipes. Maintenance matters too: a tree that dies after two years provides little shade. Singapore has shown what sustained political commitment can achieve by requiring greenery in many new developments, but even there, dense underground infrastructure limits where large trees can grow." },
      { label: "C", text: "Green roofs offer another route. A layer of soil and plants insulates a building, slows rainwater runoff and creates habitat for insects and birds. However, roofs must be strong enough to carry the extra weight, and plants may need irrigation in dry periods. Green roofs are therefore most useful on suitable buildings rather than as a universal answer. Reflective 'cool roofs', which have a high albedo, are cheaper and can lower surface temperatures sharply. Their weakness is seasonal: in colder places, a white roof may reduce welcome warmth in winter. Glare and dust can also reduce their benefit over time." },
      { label: "D", text: "Street design matters as much as individual buildings. Narrow streets with shade trees, awnings and lighter-coloured surfaces can keep pedestrians cooler, while parks and ponds provide places to rest. Medellín's green corridors and Seoul's restored stream are often cited as examples of projects that combined cooling with better public space. Measurements in some neighbourhoods have found air temperatures two to four degrees lower than in nearby districts, although results depend on wind, humidity and the time of day. What works in a dry city may fail in a humid one." },
      { label: "E", text: "The lesson from these experiments is that no single measure is enough. Trees, reflective surfaces, green roofs and water features work best as a combined strategy, and cooling must be included when decisions are made about housing, transport and energy. Researchers also stress that temperatures should be measured across whole neighbourhoods, not just at one weather station. Finally, cooling is a question of equity: shade, drinking water and cool public rooms should reach the people who cannot afford to stay indoors with air-conditioning." }
    ],
    questions: [
      { type: "tfng", statement: "Vehicles and air-conditioning units contribute to higher temperatures in cities.", answer: "TRUE", explain: "A 段：Vehicles and air-conditioning units add more heat." },
      { type: "tfng", statement: "Trees cool the air only by providing shade.", answer: "FALSE", explain: "B 段：除了 shade，树叶还通过 evapotranspiration 释放水汽。only 是明显陷阱。" },
      { type: "tfng", statement: "Every city has enough water to plant trees across all its streets.", answer: "FALSE", explain: "B 段：In arid cities, watering young trees can be expensive and may compete with other uses of water." },
      { type: "tfng", statement: "The passage recommends replacing all green roofs with white roofs.", answer: "NOT GIVEN", explain: "C 段只比较了两种屋顶的利弊，没有提出全部替换的建议。" },
      { type: "mcq", question: "The word 'albedo' in Paragraph C refers to", options: ["the amount of heat a building keeps", "the ability of a surface to reflect sunlight", "the speed at which rainwater drains", "the weight a roof can support"], answer: 1, explain: "C 段：reflective 'cool roofs', which have a high albedo → 高反射率。" },
      { type: "gap", sentence: "Green roofs can slow rainwater ___, provide habitat and insulate buildings.", answers: ["runoff", "run-off"], explain: "C 段：slows rainwater runoff。" }
    ]
  },
  {
    id: "r2",
    title: "When machines learn to teach",
    theme: "科技与教育",
    band: "7.0–8.0",
    minutes: 20,
    strategy: "先读题目再扫读定位。FALSE 要能找到反义或反事实；NOT GIVEN 是“没提”，不能用背景知识推测。",
    glossary: [
      { word: "adaptive", meaning: "自适应的" },
      { word: "tutor", meaning: "辅导老师 / 辅导系统" },
      { word: "bias", meaning: "偏见" },
      { word: "over-reliance", meaning: "过度依赖" },
      { word: "critical", meaning: "批判性的；关键的" }
    ],
    passage: [
      { label: "A", text: "For decades, schools have been promised that technology would transform learning. Radio, television and the personal computer all arrived with similar claims, and each found a place in classrooms without replacing teachers. Artificial intelligence (AI) is now being presented as the next step. Unlike earlier tools, AI systems can respond to a learner's answers, adjust the difficulty of the next task and offer immediate feedback. In subjects such as mathematics and foreign languages, these features have obvious appeal: a student who is stuck can receive help at eleven o'clock at night, and a teacher can see which error patterns are shared by a whole class." },
      { label: "B", text: "The strongest case for AI tutoring is that it can adapt. A well-designed system tracks what a learner has mastered and chooses activities that target the next gap. It can also provide hints before giving away the answer, which is more useful than a page of solutions. In a large class, the teacher cannot read every exercise in real time; a dashboard that groups common mistakes may help. This does not make the teacher unnecessary. It changes the teacher's job from explaining the same point to everyone towards coaching individuals and planning discussions." },
      { label: "C", text: "There are serious risks. AI models can produce confident but incorrect explanations, and students may not have the knowledge to challenge them. Training data can contain cultural biases, while systems that collect detailed records of a child's performance raise questions about privacy and consent. Schools with poor internet access or old devices may be left behind. Perhaps most subtly, students may become dependent on instant answers and lose the habit of struggling with a difficult problem. The design of the tool determines whether it encourages thinking or simply supplies answers." },
      { label: "D", text: "Evidence about learning outcomes is mixed. Trials of adaptive mathematics software in several countries have produced modest gains, with the largest benefits for students who used the system regularly and whose teachers received training. Studies that simply handed out laptops or tablets often found little effect on achievement. This should not surprise us: a tool does not teach by itself. Its impact depends on the quality of its content, the amount of time students spend using it and, above all, how teachers integrate it into lessons." },
      { label: "E", text: "The sensible conclusion is therefore neither uncritical enthusiasm nor blanket rejection. Schools should test AI tools on a small scale, check their accuracy and ask who benefits and who might be disadvantaged. Teachers need time to learn how the systems work and to share what fails. Students also need explicit guidance in questioning AI output. Some call this 'critical AI literacy': the ability to judge what a machine has produced, ask for evidence and recognise when a confident answer is not a reliable one. If schools teach that skill, students will be better prepared for a workplace in which AI tools are ordinary." }
    ],
    questions: [
      { type: "tfng", statement: "Adaptive systems can change the difficulty of the next task according to a learner's answers.", answer: "TRUE", explain: "A 段：adjust the difficulty of the next task and offer immediate feedback。" },
      { type: "tfng", statement: "Most controlled trials show that AI tutors produce large improvements in learning.", answer: "FALSE", explain: "D 段：Evidence is mixed; trials produced modest gains. “large” 与原文矛盾。" },
      { type: "tfng", statement: "The author argues that teachers will soon be unnecessary.", answer: "FALSE", explain: "B 段：This does not make the teacher unnecessary；E 段也反对 blanket rejection。" },
      { type: "mcq", question: "Which risk of AI tutoring is mentioned in Paragraph C?", options: ["It can make confident statements that are wrong", "It always increases the cost of textbooks", "It prevents teachers from seeing common errors", "It makes lessons too easy for advanced students"], answer: 0, explain: "C 段：AI models can produce confident but incorrect explanations。" },
      { type: "mcq", question: "What was associated with the largest benefits in adaptive-software trials?", options: ["Giving every student a laptop", "Regular use combined with teacher training", "Replacing homework with online tasks", "Using the software only for revision"], answer: 1, explain: "D 段：largest benefits for students who used the system regularly and whose teachers received training。" },
      { type: "gap", sentence: "The author says schools should develop students' ___ AI literacy.", answers: ["critical"], explain: "E 段：Some call this 'critical AI literacy'。" }
    ]
  },
  {
    id: "r3",
    title: "The science of a good night's sleep",
    theme: "健康与生活方式",
    band: "7.0–8.0",
    minutes: 20,
    strategy: "段落标题题先读标题、抓段落主线。一个段落反复出现的概念是主旨，例子和数字通常只是支撑。",
    glossary: [
      { word: "consolidation", meaning: "巩固" },
      { word: "deprivation", meaning: "剥夺" },
      { word: "chronic", meaning: "长期的" },
      { word: "shift work", meaning: "轮班工作" },
      { word: "social jetlag", meaning: "社交时差" }
    ],
    passage: [
      { label: "A", text: "Sleep is not a simple switch that turns the brain off. Across the night, the brain moves through several cycles, each lasting roughly ninety minutes. Deep, slow-wave sleep is prominent in the early part of the night, while rapid eye movement (REM) sleep becomes longer towards morning. During REM sleep, the eyes move rapidly, muscles become temporarily weak and most vivid dreaming occurs. These stages were once treated as passive rest, but brain imaging has revealed complex activity throughout the night." },
      { label: "B", text: "Sleep appears to do different work for different kinds of memory. During slow-wave sleep, the brain replays patterns of activity recorded during the day, strengthening newly formed memories and helping to transfer them into long-term storage. REM sleep, by contrast, is thought to support emotional processing and creative problem-solving. In one experiment, people who learned a list of words in the evening recalled more of them after a full night's sleep than those who stayed awake. The effect is not uniformly large, and some studies find it stronger for declarative facts than for skills, but the general pattern is consistent." },
      { label: "C", text: "Insufficient sleep has costs that go beyond feeling tired. Attention and working memory decline, and people tend to underestimate how impaired they are. Chronic short sleep is associated with a higher risk of obesity, type 2 diabetes, heart disease and depression. The claim that successful people need only four or five hours is misleading: such patterns suit a tiny minority, and even they may rely on caffeine and quiet errors. For most adults, seven to nine hours is a reasonable range." },
      { label: "D", text: "Modern schedules work against sleep. Artificial light in the evening delays the body's internal clock, and caffeine consumed in the afternoon can still interfere with sleep at night. Late shifts and long working weeks make regular routines difficult, and people who sleep poorly during the week often try to catch up at the weekend. This pattern, sometimes called social jetlag, leaves the body clock shifting back and forth. Adolescents are especially vulnerable because their natural sleep timing moves later just as school start times require them to get up early." },
      { label: "E", text: "The most effective advice is unglamorous. Going to bed and waking at consistent times, including at weekends, helps the body clock settle. Morning daylight, a wind-down period without bright screens, and keeping the bedroom cool and dark all support sleep. People with persistent insomnia are usually better served by a structured programme such as cognitive behavioural therapy for insomnia than by sleeping pills, which are not designed for long-term use. The aim is not a perfect night but a reliable rhythm." }
    ],
    questions: [
      { type: "match", question: "Paragraph A", options: [{ label: "i", text: "A mirror of the day's events" }, { label: "ii", text: "Sleep is more active than it looks" }, { label: "iii", text: "The price of missing sleep" }, { label: "iv", text: "How modern life disturbs sleep" }, { label: "v", text: "Simple habits that support sleep" }], answer: "ii", explain: "A 段强调大脑整夜有复杂活动，不是被动休息。" },
      { type: "match", question: "Paragraph B", options: [{ label: "i", text: "A mirror of the day's events" }, { label: "ii", text: "Sleep is more active than it looks" }, { label: "iii", text: "The price of missing sleep" }, { label: "iv", text: "How modern life disturbs sleep" }, { label: "v", text: "Simple habits that support sleep" }], answer: "i", explain: "B 段的核心：睡眠重放白天的活动模式，服务记忆巩固。" },
      { type: "match", question: "Paragraph C", options: [{ label: "i", text: "A mirror of the day's events" }, { label: "ii", text: "Sleep is more active than it looks" }, { label: "iii", text: "The price of missing sleep" }, { label: "iv", text: "How modern life disturbs sleep" }, { label: "v", text: "Simple habits that support sleep" }], answer: "iii", explain: "C 段列举睡眠不足的健康代价。" },
      { type: "match", question: "Paragraph D", options: [{ label: "i", text: "A mirror of the day's events" }, { label: "ii", text: "Sleep is more active than it looks" }, { label: "iii", text: "The price of missing sleep" }, { label: "iv", text: "How modern life disturbs sleep" }, { label: "v", text: "Simple habits that support sleep" }], answer: "iv", explain: "D 段：artificial light, caffeine, shift work, social jetlag。" },
      { type: "match", question: "Paragraph E", options: [{ label: "i", text: "A mirror of the day's events" }, { label: "ii", text: "Sleep is more active than it looks" }, { label: "iii", text: "The price of missing sleep" }, { label: "iv", text: "How modern life disturbs sleep" }, { label: "v", text: "Simple habits that support sleep" }], answer: "v", explain: "E 段：固定起床时间、晨光、减少屏幕、CBT-I 等实用建议。" },
      { type: "gap", sentence: "The author recommends going to bed and waking at consistent times, including at ___.", answers: ["weekends", "the weekend"], explain: "E 段：including at weekends。" }
    ]
  },
  {
    id: "r4",
    title: "The repair café movement",
    theme: "消费与社会创新",
    band: "7.0–8.0",
    minutes: 20,
    strategy: "句子结尾匹配题先看句子前半段的语法和逻辑，再回原文找完整表述。注意代词和同义替换。",
    glossary: [
      { word: "planned obsolescence", meaning: "计划性淘汰" },
      { word: "throwaway culture", meaning: "用完即弃文化" },
      { word: "liability", meaning: "责任；法律风险" },
      { word: "spare parts", meaning: "备用零件" },
      { word: "advocacy", meaning: "倡导" }
    ],
    passage: [
      { label: "A", text: "The first repair café opened in Amsterdam in 2009. The idea was simple: people bring broken items to a community space, and volunteers help them diagnose and fix the problem. Most repairs are free; visitors pay only for spare parts. Cafés now operate in thousands of towns and cities, fixing lamps, toasters, bicycles, clothes and, when possible, laptops. Their growth reflects unease with a throwaway culture in which cheap products are discarded rather than repaired. Many electrical goods are difficult to mend because parts are sealed inside, software is locked or spare parts are not sold to independent repairers." },
      { label: "B", text: "The environmental argument is straightforward. Every repaired product avoids the energy and materials needed to make a new one, and it may postpone the purchase of a replacement by months or years. Repair also keeps goods out of landfill. Yet the climate benefit depends on what is repaired and how often. Replacing an old, inefficient appliance with a new one can sometimes be greener than repairing it. The movement's supporters accept this complexity and argue that the first question should always be whether a product can be kept in use." },
      { label: "C", text: "The social benefits may be as important as the environmental ones. Repair cafés are usually staffed by volunteers, many of them retired engineers, tailors or hobbyists who enjoy passing on practical skills. A visitor learns how to use a screwdriver, read a circuit or sew a hem, and often returns to help someone else. Older volunteers pass on skills to younger visitors, while neighbours who might never have met discover a shared interest. For people on low incomes, free repair can also be a practical form of support." },
      { label: "D", text: "Cafés face real constraints. Volunteers must avoid injury and cannot take on repairs that require specialist equipment. Legal liability can be a concern, particularly with electrical items or children's toys. The right to repair movement has won attention for changing rules, but campaigners say much more is needed. Manufacturers sometimes refuse to supply parts or manuals, and some repair cafés cannot obtain replacement batteries or screens at reasonable prices. Time is another limit: a difficult repair may occupy a volunteer for an entire afternoon." },
      { label: "E", text: "Some cafés are now collecting data about which products fail most often. This evidence is useful for advocacy: it can support arguments for laws that require products to be more repairable and for public information about reliable brands. Repair networks also train new volunteers and share safety guidance. The movement is not nostalgic about the past. It borrows the practical skills of an earlier age and applies them to a modern problem: how to keep useful objects in use for longer." }
    ],
    questions: [
      { type: "match", question: "The first repair café", options: [{ label: "A", text: "was set up in the Netherlands in 2009." }, { label: "B", text: "pass on practical skills to younger visitors." }, { label: "C", text: "are often hard to mend because parts are not available." }, { label: "D", text: "for laws that require products to be more repairable." }, { label: "E", text: "can be greener than repairing an old appliance." }], answer: "A", explain: "A 段：The first repair café opened in Amsterdam in 2009.（荷兰）" },
      { type: "match", question: "Older volunteers", options: [{ label: "A", text: "was set up in the Netherlands in 2009." }, { label: "B", text: "pass on practical skills to younger visitors." }, { label: "C", text: "are often hard to mend because parts are not available." }, { label: "D", text: "for laws that require products to be more repairable." }, { label: "E", text: "can be greener than repairing an old appliance." }], answer: "B", explain: "C 段：Older volunteers pass on skills to younger visitors。" },
      { type: "match", question: "Many electrical goods", options: [{ label: "A", text: "was set up in the Netherlands in 2009." }, { label: "B", text: "pass on practical skills to younger visitors." }, { label: "C", text: "are often hard to mend because parts are not available." }, { label: "D", text: "for laws that require products to be more repairable." }, { label: "E", text: "can be greener than repairing an old appliance." }], answer: "C", explain: "A 段：parts are sealed inside, software is locked or spare parts are not sold。D 段也提到拿不到 parts。" },
      { type: "match", question: "Some repair networks campaign", options: [{ label: "A", text: "was set up in the Netherlands in 2009." }, { label: "B", text: "pass on practical skills to younger visitors." }, { label: "C", text: "are often hard to mend because parts are not available." }, { label: "D", text: "for laws that require products to be more repairable." }, { label: "E", text: "can be greener than repairing an old appliance." }], answer: "D", explain: "E 段：support arguments for laws that require products to be more repairable。" },
      { type: "gap", sentence: "Repair cafés are usually staffed by ___.", answers: ["volunteers"], explain: "C 段：Repair cafés are usually staffed by volunteers。" },
      { type: "gap", sentence: "Some cafés collect ___ about which products fail most often.", answers: ["data", "evidence", "information"], explain: "E 段：collecting data about which products fail most often。" }
    ]
  }
];
