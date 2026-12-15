// Original IELTS-style writing tasks, current-theme prompts and Task 1 visuals.
// Prompts are original simulations written for this app, not leaked exam papers.
export const WRITING = [
  {
    id: "w1", taskType: 2, title: "AI 会让课堂消失吗", theme: "教育与科技", questionType: "讨论双方观点 + 你的观点",
    prompt: "Some people believe that artificial intelligence will make traditional classrooms unnecessary, while others think teachers will remain essential. Discuss both views and give your own opinion.",
    minWords: 250, suggestedMinutes: 40,
    guide: "这是 discussion 题：两边都要解释，最后必须给出你的立场。最稳的立场通常是“有条件地支持一方/混合模式”，但不要写成墙头草——立场句要清楚。",
    outline: [
      { label: "开头", ideas: "改写题目 + 指出争论 + 给出你的观点（AI 会改变课堂，但不会让教师消失）。" },
      { label: "主体 1", ideas: "AI 的优势：个性化练习、即时反馈、随时可用、降低重复劳动成本；举一个具体场景（口语纠音/数学分层练习）。" },
      { label: "主体 2", ideas: "教师不可替代：动机与纪律、复杂讨论、价值观与伦理、发现学生情绪和家庭问题。" },
      { label: "我的观点", ideas: "AI 做‘教练’，教师做‘导演’；混合模式 + 教师培训 + 学生批判性使用。" },
      { label: "结尾", ideas: "重申立场，不引入新论点。" }
    ],
    phrases: ["personalised practice", "immediate feedback", "at scale", "a substitute for", "complement rather than replace", "the human element", "critical AI literacy"],
    sampleThesis: "While AI will clearly change what happens inside classrooms, I believe it will complement rather than replace teachers, because learning depends on motivation, judgement and human relationships as much as on information.",
    trap: "只写 AI 的好处，最后才补一句“我也同意老师重要”，导致两边讨论失衡、立场模糊。"
  },
  {
    id: "w2", taskType: 2, title: "大学教育应该免费吗", theme: "教育公平", questionType: "同意 / 不同意（程度）",
    prompt: "Some people think that university education should be free for all students. To what extent do you agree or disagree?",
    minWords: 250, suggestedMinutes: 40,
    guide: "to what extent 允许你“部分同意”。选择 free for all 还是 targeted support，取决于你能否给出清晰的资金来源和公平论证。立场可以折中，但要有明确边界。",
    outline: [
      { label: "开头", ideas: "改写 + 明确立场（例如：支持降低门槛，但不认为所有人都应完全免费；资金应优先给低收入学生）。" },
      { label: "主体 1", ideas: "免费的好处：机会平等、减少债务、提高技能供给、长期税收回报。" },
      { label: "主体 2", ideas: "限制：财政负担、可能补贴高收入家庭、学位扩张可能稀释质量；用 targeted scholarships / income-contingent loans 替代。" },
      { label: "我的观点", ideas: "公共资金优先保障低收入和关键专业；同时控制成本、提高透明度。" },
      { label: "结尾", ideas: "总结条件，避免绝对化。" }
    ],
    phrases: ["equal access to", "socioeconomic background", "tuition fees", "public funding", "means-tested support", "income-contingent loan", "a level playing field"],
    sampleThesis: "I agree that cost should never be a barrier to higher education, but I do not believe that free university for every student is the most effective use of limited public funds.",
    trap: "“partly agree”后主体两段各说各的，却没有回答“到底同意到什么程度”。"
  },
  {
    id: "w3", taskType: 2, title: "城市拥堵：原因与解法", theme: "城市与交通", questionType: "原因 + 解决方案",
    prompt: "In many cities, traffic congestion is becoming worse. What are the main causes of this problem, and what solutions should governments and individuals consider?",
    minWords: 250, suggestedMinutes: 40,
    guide: "原因和解决方案要一一对应。若你写“私家车太多”，解决方案就应落在减少私家车使用（公交/拥堵费/停车管理），而不是突然跳到“多建学校”。",
    outline: [
      { label: "开头", ideas: "改写 + 指出两个任务（causes + solutions）；可给你的总判断：供需失衡 + 规划问题。" },
      { label: "主体 1", ideas: "原因：人口与就业集中、公交不可靠、停车便宜、城市蔓延、施工与事故。" },
      { label: "主体 2", ideas: "方案：可靠公交与自行车道、拥堵定价、提高停车费/减少停车位、错峰与远程办公、土地混合使用。" },
      { label: "我的观点", ideas: "治理需求比单纯扩路更有效；不同城市要组合使用，别只写“政府教育大家”。" },
      { label: "结尾", ideas: "总结因果对应，强调可持续。" }
    ],
    phrases: ["traffic congestion", "peak-hour commuting", "public transport networks", "congestion charging", "urban sprawl", "mixed-use development", "a cycle-friendly city"],
    sampleThesis: "Congestion is less a problem of too many roads than of too many journeys concentrated in the same time and place, so the most effective responses combine better public transport with prices that reflect the cost of driving.",
    trap: "解决方案泛泛而谈（“加强教育/提高意识”），没有对应前面的原因。"
  },
  {
    id: "w4", taskType: 2, title: "远程办公的利与弊", theme: "工作与科技", questionType: "优势 + 劣势",
    prompt: "Some people believe that working from home is better for both employees and employers. To what extent do you agree or disagree?",
    minWords: 250, suggestedMinutes: 40,
    guide: "题目限定 both employees and employers，因此每一段都要同时问到“员工”和“雇主”，否则 Task Response 会偏题。",
    outline: [
      { label: "开头", ideas: "改写 + 立场（对员工有明显好处，但并非对雇主总是如此，取决于行业与管理）。" },
      { label: "主体 1", ideas: "员工：省通勤、灵活、照顾家庭；雇主：降低办公室成本、扩大招聘范围、保留人才。" },
      { label: "主体 2", ideas: "反面：团队协作、培训新人、公司文化、网络与设备成本、工作与生活边界模糊、孤立感。" },
      { label: "我的观点", ideas: "混合办公优于完全远程；需要明确规则、指标与线下协作日。" },
      { label: "结尾", ideas: "重申“取决于岗位和管理方式”。" }
    ],
    phrases: ["remote working", "commuting time", "work-life balance", "team collaboration", "office overheads", "hybrid model", "onboarding new staff"],
    sampleThesis: "I agree that home-working can benefit both sides, but only for some roles and only when employers manage collaboration and isolation deliberately.",
    trap: "只谈员工的好处，忘记题目中的 employers，或只写一个主体段导致论证单薄。"
  },
  {
    id: "w5", taskType: 2, title: "青少年犯罪：原因与应对", theme: "社会与犯罪", questionType: "原因 + 最合适的处理方式",
    prompt: "In some countries, crime among young people is increasing. What do you think are the reasons for this trend? What approaches are most suitable for young offenders?",
    minWords: 250, suggestedMinutes: 40,
    guide: "这是近期高频的 double question：reason + suitable approaches。措施要针对原因；对 young offenders 的政策应体现年龄特点，而不是照搬成人刑罚。",
    outline: [
      { label: "开头", ideas: "改写 + 给出总判断：原因多为家庭、学校、同伴、机会与网络；应对应偏预防与改造。" },
      { label: "主体 1", ideas: "原因：家庭监管不足、贫困与缺乏机会、同伴压力、学业失败、网络暴力/有害内容、心理健康服务不足。" },
      { label: "主体 2", ideas: "对策：早期干预与家庭支持、学校辅导、青少年法庭/社区服务、教育职业培训、限制再犯的修复性司法；严重暴力仍需关押。" },
      { label: "我的观点", ideas: "预防比惩罚便宜；但不能忽视受害者与公共安全。" },
      { label: "结尾", ideas: "总结：原因多因，措施分级。" }
    ],
    phrases: ["juvenile crime", "peer pressure", "early intervention", "restorative justice", "community service", "reoffending rates", "youth offending"],
    sampleThesis: "The rise in youth crime is mostly a symptom of unmet needs rather than simple wickedness, so the most suitable responses are early prevention and rehabilitation, with detention reserved for the most serious cases.",
    trap: "把 young offenders 全部按成人重刑处理，或忽略了“为什么最近会增加”。"
  },
  {
    id: "w6", taskType: 2, title: "医美为什么流行", theme: "健康、媒体与消费", questionType: "原因 + 积极/消极判断",
    prompt: "More and more people are choosing cosmetic surgery in order to improve their appearance. Why is this happening? Do you think this is a positive or negative development?",
    minWords: 250, suggestedMinutes: 40,
    guide: "原因与评价都要写。评价不必全盘否定：可以承认对某些人的心理帮助，同时指出行业监管、青少年与身体形象风险。",
    outline: [
      { label: "开头", ideas: "改写 + 总评（总体偏负面，但应有监管与医疗边界）。" },
      { label: "主体 1", ideas: "原因：社交媒体与滤镜、名人文化、外貌与职业竞争、医疗广告与分期付款、对外貌焦虑的羞耻感下降。" },
      { label: "主体 2", ideas: "消极：身体形象焦虑、青少年风险、手术并发症、医疗旅游监管、消费主义；积极面：对先天缺陷/事故修复者的心理帮助。" },
      { label: "我的观点", ideas: "需要更严格的年龄限制、广告规则、心理评估和并发症信息公开。" },
      { label: "结尾", ideas: "总结评价，提出边界。" }
    ],
    phrases: ["cosmetic surgery", "body image", "social media filters", "appearance anxiety", "medical regulation", "informed consent", "a quick fix"],
    sampleThesis: "Although cosmetic procedures can genuinely improve life for some people, I see the current boom as a mainly negative development because it turns appearance anxiety into a commercial market, especially for the young.",
    trap: "只写原因或只写评价；评价段没有回答 positive or negative，而是罗列两边。"
  },
  {
    id: "w7", taskType: 2, title: "体育赞助是好事吗", theme: "媒体与体育", questionType: "同意 / 不同意（程度）",
    prompt: "Large companies sponsor sports as a way to advertise their products and services. Some people think that this affects sports in a negative way. To what extent do you agree or disagree?",
    minWords: 250, suggestedMinutes: 40,
    guide: "题目焦点是 “affects sports negatively”，不是“广告是否道德”。要写出对体育本身的影响，如资金、商业化、赛事时间、运动员健康、基层与精英资源分配。",
    outline: [
      { label: "开头", ideas: "改写 + 部分不同意：赞助带来资金与曝光，但会带来商业化偏差；整体可管理。" },
      { label: "主体 1", ideas: "正面：资金支持赛事、青训、场馆和运动员收入；让小众项目被看见。" },
      { label: "主体 2", ideas: "负面：赞助商左右赛程与转播时间、博彩/高糖饮料的品牌联想、精英项目挤压基层、球迷成本上升。" },
      { label: "我的观点", ideas: "应提高透明度、限制不健康产品、保障基层投入，而不是一刀切禁止。" },
      { label: "结尾", ideas: "重申条件性立场。" }
    ],
    phrases: ["corporate sponsorship", "broadcast rights", "grassroots sport", "commercial pressure", "elite athletes", "brand association", "transparency rules"],
    sampleThesis: "I partly disagree with the claim: sponsorship funds sports that would otherwise struggle, but unchecked commercial influence can distort schedules and priorities, so regulation matters.",
    trap: "通篇讨论广告对消费者好坏，跑题到 advertising；或完全忽略 “affects sports”。"
  },
  {
    id: "w8", taskType: 2, title: "广告让我们买不需要的东西？", theme: "消费与媒体", questionType: "同意 / 不同意（程度）",
    prompt: "Advertising encourages people to buy things they do not need. To what extent do you agree or disagree?",
    minWords: 250, suggestedMinutes: 40,
    guide: "注意 “to what extent”：广告确实创造欲望，但消费者也有判断力，且广告提供信息。最好区分“需要/想要”和不同人群、不同产品。",
    outline: [
      { label: "开头", ideas: "改写 + 立场：广告放大冲动消费，但把责任全推给广告过于简单。" },
      { label: "主体 1", ideas: "支持：制造焦虑、身份认同、限时折扣、 influencer 推荐、把“想要”包装成“需要”。" },
      { label: "主体 2", ideas: "限制：广告也提供价格/功能信息；消费者有选择；收入、习惯、社会比较也在起作用；部分监管（如儿童广告）更有效。" },
      { label: "我的观点", ideas: "重点在透明与媒介素养，而不是全面禁止。" },
      { label: "结尾", ideas: "重申程度与条件。" }
    ],
    phrases: ["impulse buying", "persuasive techniques", "disposable income", "status goods", "targeted advertising", "media literacy", "consumer autonomy"],
    sampleThesis: "Advertising clearly inflates desire for things people could live without, but I disagree that it is the main cause of unnecessary consumption; disposable income and social comparison matter just as much.",
    trap: "只举自己/朋友的例子，缺少因果分析；或者把“advertising”与“marketing”混为一谈。"
  },
  {
    id: "w9", taskType: 2, title: "国际旅游对当地社区", theme: "全球化与旅游", questionType: "积极 / 消极发展",
    prompt: "International tourism has increased rapidly in many places. Is this a positive or negative development for local communities?",
    minWords: 250, suggestedMinutes: 40,
    guide: "限定对象是 local communities，不是国家经济总量。需要讨论收益如何分配、生活成本、文化、环境、就业质量。",
    outline: [
      { label: "开头", ideas: "改写 + 总评：条件性积极——有收益，但依赖少数公司/旺季会转嫁成本。" },
      { label: "主体 1", ideas: "正面：就业、手工艺与餐饮、基础设施、文化保护资金、交流。" },
      { label: "主体 2", ideas: "负面：房租与物价上涨、低薪季节工、过度拥挤、水资源与垃圾、文化表演化、收益流向外部连锁。" },
      { label: "我的观点", ideas: "社区需要参与决策、税收/人多时征费、限制承载量、支持本地经营。" },
      { label: "结尾", ideas: "总结条件。" }
    ],
    phrases: ["overtourism", "seasonal employment", "local ownership", "cultural commodification", "carrying capacity", "tourism revenue", "rising living costs"],
    sampleThesis: "For local communities, the growth of international tourism is not automatically positive: it creates income but can also raise living costs and crowd out everyday life unless residents share in decisions and profits.",
    trap: "只写“促进经济发展”，没有落到 local communities；或没有回答 positive/negative。"
  },
  {
    id: "w10", taskType: 2, title: "小学就开始学外语？", theme: "教育", questionType: "优势大于劣势？",
    prompt: "Some people think that children should start learning a foreign language at primary school rather than secondary school. Do the advantages outweigh the disadvantages?",
    minWords: 250, suggestedMinutes: 40,
    guide: "“Do the advantages outweigh the disadvantages?” 要求你明确比较，不只是列出两边。选择一个立场并用比较句说明为什么一边更重。",
    outline: [
      { label: "开头", ideas: "改写 + 立场：总体优势更大，但前提是师资与课时合理。" },
      { label: "主体 1", ideas: "优势：语音敏感期、更早建立兴趣、认知灵活、减少以后焦虑；每周短时间即可。" },
      { label: "主体 2", ideas: "劣势：母语与阅读时间被挤压、合格教师不足、班级大导致口语练习少、过早考试压力。" },
      { label: "我的观点", ideas: "用游戏/歌曲/短时高频，避免纸笔考试；质量优先于提前。" },
      { label: "结尾", ideas: "重新比较并总结。" }
    ],
    phrases: ["foreign language acquisition", "a sensitive period", "lesson time", "trained teachers", "play-based learning", "cognitive flexibility", "an early start"],
    sampleThesis: "Although an earlier start can crowd the primary curriculum, the advantages outweigh the disadvantages when lessons are short, play-based and taught by trained teachers.",
    trap: "只写 advantages 不写 disadvantages，或写了 but 之后没有进行“比较”。"
  },
  {
    id: "w11", taskType: 2, title: "提高开车成本，还是改善公交？", theme: "交通政策", questionType: "讨论双方观点 + 你的观点",
    prompt: "Some people believe that the best way to reduce traffic is to raise the cost of driving. Others think public transport should be improved instead. Discuss both views and give your own opinion.",
    minWords: 250, suggestedMinutes: 40,
    guide: "这是政策讨论题。两边都要解释条件：拥堵费在公交不可靠时可能伤害低收入通勤者；改善公交则需要资金和时间。",
    outline: [
      { label: "开头", ideas: "改写 + 立场：提高开车成本有效，但必须与可靠公交配套，单独使用不公平也不可持续。" },
      { label: "主体 1", ideas: "高价：拥堵费、停车费、燃油税改变行为；收入可用于公交；减少拥堵与污染。" },
      { label: "主体 2", ideas: "先改善公交：地铁/快速公交、班次与准点、自行车道、换乘；否则没有替代方案。" },
      { label: "我的观点", ideas: "组合：先提供替代，再逐步定价；对低收入者豁免或返还；规划与远程办公。" },
      { label: "结尾", ideas: "总结条件与顺序。" }
    ],
    phrases: ["congestion pricing", "public transport reliability", "parking charges", "transport spending", "low-income commuters", "a viable alternative", "fare revenue"],
    sampleThesis: "Pricing driving is a powerful lever, but it should come after reliable alternatives are in place; otherwise the policy punishes people who have no realistic choice.",
    trap: "讨论“油价上涨”对家庭开支的影响，偏离“减少拥堵”的政策目标。"
  },
  {
    id: "w12", taskType: 2, title: "年轻人为什么花太多时间上网", theme: "科技与青少年", questionType: "原因 + 解决方案",
    prompt: "Many young people today spend too much time online. What are the causes of this trend, and what can parents and schools do to address it?",
    minWords: 250, suggestedMinutes: 40,
    guide: "限定父母和学校，不要只写“政府加强监管”。原因与措施要对应；避免把互联网本身妖魔化。",
    outline: [
      { label: "开头", ideas: "改写 + 原因总判断：设计、社交、逃避与无聊；措施要区分家庭与学校。" },
      { label: "主体 1", ideas: "原因：算法与无限滚动、同伴社交需求、游戏/短视频即时奖励、学业压力或孤独、睡眠不足、家长也常在手机上。" },
      { label: "主体 2", ideas: "父母：共同规则、无屏时段/ bedroom 不带手机、陪孩子做线下活动、以身作则；学校：屏幕教育、短活动、心理支持、家长工作坊。" },
      { label: "我的观点", ideas: "重点是自主管理而非完全禁止；平台设计也应承担责任。" },
      { label: "结尾", ideas: "总结家校协作。" }
    ],
    phrases: ["screen time", "endless scrolling", "peer pressure", "digital literacy", "bedtime routines", "role modelling", "a whole-school approach"],
    sampleThesis: "Young people's excessive screen use is driven less by laziness than by persuasive design and unmet social needs, so parents and schools need consistent limits and attractive offline alternatives rather than simple bans.",
    trap: "措施只写父母或只写学校；或原因与措施完全不匹配。"
  },
  {
    id: "w13", taskType: 2, title: "教育为了工作，还是成为完整的人", theme: "教育目的", questionType: "讨论双方观点 + 你的观点",
    prompt: "Some people think that the most important goal of education is to prepare students for work. Others believe it should develop the whole person. Discuss both views and give your own opinion.",
    minWords: 250, suggestedMinutes: 40,
    guide: "这是一道抽象但常见的教育题。用具体课程与能力来落地：职业技能、批判思维、艺术、体育、公民素养、终身学习。",
    outline: [
      { label: "开头", ideas: "改写 + 立场：就业能力与全人发展不是零和，真正的问题是学校如何平衡。" },
      { label: "主体 1", ideas: "工作导向：经济独立、技能缺口、雇主需求、职业培训与实习、降低失业。" },
      { label: "主体 2", ideas: "全人：批判性思维、创造力、公民参与、健康、审美、适应变化的能力。" },
      { label: "我的观点", ideas: "基础阶段重全人，后期增加职业路径；通过项目/实习融合，而不是把教育变成培训。" },
      { label: "结尾", ideas: "重申融合观点。" }
    ],
    phrases: ["employability", "transferable skills", "holistic development", "civic participation", "lifelong learning", "the whole person", "a narrow curriculum"],
    sampleThesis: "The choice is not between a job and a life: education should do both, giving young people marketable skills while also teaching them how to think, participate and keep learning.",
    trap: "立场变成“两者都重要”就结束，没有解释如何在课程中平衡。"
  },
  {
    id: "w14", taskType: 2, title: "更短的工作周", theme: "工作与生活", questionType: "同意 / 不同意",
    prompt: "Some people argue that a shorter working week would improve employees' lives and benefit employers. To what extent do you agree or disagree?",
    minWords: 250, suggestedMinutes: 40,
    guide: "又是 both employees and employers；注意“shorter working week”不等于“每天少干一点点”，可能是四天工作制。要讨论生产力、客户需求、收入与公平。",
    outline: [
      { label: "开头", ideas: "改写 + 立场：部分同意——在知识型/可衡量的岗位可行，服务业与医院不能一刀切。" },
      { label: "主体 1", ideas: "员工：通勤与倦怠下降、健康与家庭时间；雇主：缺勤与离职下降、吸引人才、会议减少、专注提升。" },
      { label: "主体 2", ideas: "限制：中小企业和24/7行业、客户期望、工作强度反而增加、收入减少、不公平（有薪假期差异）、执行成本。" },
      { label: "我的观点", ideas: "试点、按行业设计、保障工资与福利、以产出而非工时衡量。" },
      { label: "结尾", ideas: "条件性总结。" }
    ],
    phrases: ["a four-day week", "staff turnover", "burnout", "productivity gains", "client-facing roles", "flexible work", "output-based management"],
    sampleThesis: "A shorter week can benefit both sides in many professional jobs, but I do not agree that it works everywhere; hospitals, shops and small firms need a more gradual and tailored approach.",
    trap: "只写员工幸福，忽略雇主成本；或把 reduced hours 与 reduced pay 混为一谈。"
  },
  {
    id: "w15", taskType: 2, title: "学校该教生活技能吗", theme: "教育", questionType: "讨论双方观点 + 你的观点",
    prompt: "Some people think that schools should focus on academic subjects, while others believe that practical life skills such as cooking, budgeting and communication are just as important. Discuss both views and give your own opinion.",
    minWords: 250, suggestedMinutes: 40,
    guide: "把 “practical life skills” 具体化：预算、烹饪、沟通、合同/税务基础、数字素养、急救。学术科目的价值也要写足，避免稻草人。",
    outline: [
      { label: "开头", ideas: "改写 + 立场：生活技能应与学术并列，但不必挤掉核心学科，可以跨学科嵌入。" },
      { label: "主体 1", ideas: "学术：知识体系、阅读与计算能力、升学、长远认知发展。" },
      { label: "主体 2", ideas: "生活技能：独立生活、金融风险、健康、沟通与就业；社交媒体下的 misinformation。学生离开学校后马上用到。" },
      { label: "我的观点", ideas: "把烹饪/预算作为必修模块，用项目式学习嵌入数学与英语，而不是额外加一门考试。" },
      { label: "结尾", ideas: "总结融合方案。" }
    ],
    phrases: ["financial literacy", "independent living", "the core curriculum", "project-based learning", "applied knowledge", "life skills", "a crowded timetable"],
    sampleThesis: "Practical life skills are too important to leave to chance, but they need not crowd out academic subjects; schools can teach them through projects, budgeting tasks and communication practice.",
    trap: "把 academic subjects 写成无用的死知识，论证会显得偏激；或者只说“两者都重要”而不提出融合方式。"
  },
  {
    id: "w16", taskType: 2, title: "学校该教竞争还是合作", theme: "教育", questionType: "讨论双方观点 + 你的观点",
    prompt: "Some people think that schools should teach students how to compete, while others believe that cooperation is more important. Discuss both views and give your own opinion.",
    minWords: 250, suggestedMinutes: 40,
    guide: "competition 和 cooperation 不是非黑即白。可以按年龄、任务类型、评价方式展开；避免只写“竞争很残酷”。",
    outline: [
      { label: "开头", ideas: "改写 + 立场：两者都需要，关键是学校如何设计竞争与合作。" },
      { label: "主体 1", ideas: "竞争：激励、抗挫、现实职场、标准与卓越；但恶性排名会有害。" },
      { label: "主体 2", ideas: "合作：团队项目、沟通、领导力、复杂问题、共情；但搭便车与从众。" },
      { label: "我的观点", ideas: "低年级多合作，高年级有适度个人挑战；评价既看个人进步也看团队贡献；禁止羞辱性排名。" },
      { label: "结尾", ideas: "总结平衡。" }
    ],
    phrases: ["healthy competition", "teamwork", "resilience", "individual accountability", "group assessment", "a collaborative classroom", "assessment culture"],
    sampleThesis: "Schools should teach both competition and cooperation, but they must design them carefully: competition works when it is about personal improvement, while cooperation needs individual accountability to avoid free-riding.",
    trap: "只写一边的好处；或把 competition 等同于“考试排名”，论证面太窄。"
  },

  {
    id: "t1", taskType: 1, title: "电力结构变化", theme: "能源与环境", chartKind: "line",
    prompt: "The graph below shows the share of electricity generated by four sources in Country X between 2010 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: {
      title: "Share of electricity generated by source, Country X (2010–2024)",
      unit: "%",
      xLabels: ["2010", "2015", "2020", "2024"],
      series: [
        { name: "Coal", values: [45, 40, 32, 22] },
        { name: "Gas", values: [25, 24, 21, 20] },
        { name: "Renewables", values: [12, 18, 29, 48] },
        { name: "Nuclear", values: [18, 18, 18, 10] }
      ]
    },
    guide: "线图：先写总体趋势（renewables 上升、coal 下降），再写关键数字与交叉点（2024 年 renewables 超过 coal 成为最大来源）。不要逐点罗列。",
    outline: [
      { label: "开头", ideas: "改写题目，写清楚时间、地点和指标。" },
      { label: "Overview", ideas: "Renewables 从最小之一升到最大；coal 大幅下降；gas 缓慢下降；nuclear 基本稳定后小幅下降。" },
      { label: "主体 1", ideas: "Coal 45%→22%；gas 25%→20%；nuclear 18%→10%。" },
      { label: "主体 2", ideas: "Renewables 12%→48%，在 2020–2024 年间超过 coal；2024 年占比接近一半。" }
    ],
    phrases: ["account for", "rise steadily", "fall sharply", "overtake", "remain unchanged", "the largest source", "by contrast"],
    sampleOverview: "Overall, renewables rose dramatically to become the leading source of electricity, while the share generated from coal more than halved; gas and nuclear both declined more slowly.",
    trap: "没有 overview，或把每个年份的每个数字都写一遍。"
  },
  {
    id: "t2", taskType: 1, title: "买衣服的渠道", theme: "消费", chartKind: "bar",
    prompt: "The bar chart below shows the percentage of clothes bought through four different types of retailer in Country X in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: {
      title: "Where people in Country X bought clothes, 2015 and 2025 (%)",
      unit: "%",
      categories: ["High street", "Online", "Second-hand", "Outlet"],
      series: [
        { name: "2015", values: [55, 25, 10, 10] },
        { name: "2025", values: [32, 48, 16, 4] }
      ]
    },
    guide: "柱图：重点写最大变化（online 超过 high street；outlet 减半）。第二手上升但不是重点，一句带过。",
    outline: [
      { label: "开头", ideas: "改写：四个渠道、两个年份、百分比。" },
      { label: "Overview", ideas: "线上成为第一，实体店大幅下降；二手上升；outlet 占比最小。" },
      { label: "主体 1", ideas: "High street 55→32；online 25→48；两者位置互换。" },
      { label: "主体 2", ideas: "Second-hand 10→16；outlet 10→4；两者都远小于前两类。" }
    ],
    phrases: ["the most popular channel", "drop by 23 percentage points", "more than double", "account for", "in contrast", "the smallest share", "shift online"],
    sampleOverview: "Overall, online shopping overtook high-street shops as the most popular way to buy clothes, while the outlet share halved and second-hand purchasing grew modestly.",
    trap: "把 percentage points 和 percent 混用（55% 到 32% = 下降 23 个百分点，不是 23%）。"
  },
  {
    id: "t3", taskType: 1, title: "家庭支出变化", theme: "消费与生活", chartKind: "pies",
    prompt: "The pie charts below show the average household spending in Country X in 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: {
      title: "Average household spending, Country X",
      unit: "%",
      series: [
        { name: "2005", values: [28, 25, 17, 12, 18], labels: ["Housing", "Food", "Transport", "Leisure", "Other"] },
        { name: "2025", values: [38, 18, 15, 20, 9], labels: ["Housing", "Food", "Transport", "Leisure", "Other"] }
      ]
    },
    guide: "两张饼图：比较同一类别在两个年份的占比变化。Housing 上升最多；leisure 上升；food 下降最多；other 减半。",
    outline: [
      { label: "开头", ideas: "改写：家庭支出五类，2005 与 2025。" },
      { label: "Overview", ideas: "Housing 仍最大且上升；leisure 上升；food 与 other 下降；transport 小幅下降。" },
      { label: "主体 1", ideas: "Housing 28→38；leisure 12→20；food 25→18；other 18→9。" },
      { label: "主体 2", ideas: "Transport 17→15，是唯一变化较小的类别；总支出结构更集中于住房与休闲。" }
    ],
    phrases: ["make up", "the largest proportion", "rise by 10 percentage points", "halve", "a smaller share", "the remainder", "spending pattern"],
    sampleOverview: "Overall, housing remained the largest category and took up a larger share in 2025, while spending on food and 'other' items fell; leisure became more prominent.",
    trap: "只说“housing 最大”而没有比较变化；或把占比当绝对金额。"
  },
  {
    id: "t4", taskType: 1, title: "玻璃瓶回收流程", theme: "环境", chartKind: "process",
    prompt: "The diagram below shows how glass bottles are recycled. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: {
      title: "How glass bottles are recycled",
      unit: "",
      steps: [
        "Used bottles are collected from homes and recycling bins",
        "Bottles are transported to a recycling plant",
        "They are sorted by colour: clear, green and brown",
        "Bottles are crushed into small pieces called cullet",
        "Cullet is melted at a very high temperature",
        "The melted glass is moulded into new bottles",
        "New bottles are checked and sent to shops"
      ]
    },
    guide: "流程图：用被动语态和时间连接词描写顺序；最后写一句循环 (the cycle then begins again)。重点不是每一步的细节，而是整体阶段。",
    outline: [
      { label: "开头", ideas: "改写：玻璃瓶从收集到重新上架。" },
      { label: "Overview", ideas: "这是循环过程，主要阶段：收集 → 处理 → 熔化 → 成型 → 检验分发。" },
      { label: "主体", ideas: "按顺序写 7 步，合并相邻步骤（收集运输；分类粉碎；熔化成型；检验）。" }
    ],
    phrases: ["is collected from", "is transported to", "is sorted according to", "is crushed into", "is melted at", "is moulded into", "the cycle begins again"],
    sampleOverview: "Overall, the process consists of four main stages, from the collection of used bottles to the production of new ones, after which the cycle can start again.",
    trap: "用主动语态写成“人们把……”导致句式单一；或漏掉 overview。"
  },
  {
    id: "t5", taskType: 1, title: "小镇中心 20 年变化", theme: "城市", chartKind: "image",
    prompt: "The maps below show the town centre of Millford in 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: { src: "./assets/maps/town-centre.svg", alt: "Millford town centre in 2005 and 2025" },
    guide: "地图题：先写总体变化（从工业/停车为主变成住宅、公园和行人空间），再按区域位置描述。注意时态：2005 用过去时，2025 用现在时。",
    outline: [
      { label: "开头", ideas: "改写：Millford 市中心两幅地图。" },
      { label: "Overview", ideas: "工厂和停车场被住宅与公园取代；market square 保留并改为步行；新增自行车道。" },
      { label: "主体 1", ideas: "北部工厂 → 公寓；停车场 → 公园；市场广场铺装、限制车辆。" },
      { label: "主体 2", ideas: "南部 bus station 保留但移位/扩建；新增 café；自行车道连接公园与广场。" }
    ],
    phrases: ["be replaced by", "be converted into", "remain unchanged", "be pedestrianised", "be relocated to", "in the north of", "over the 20-year period"],
    sampleOverview: "Overall, the town centre changed from a car-oriented industrial area into a greener, more residential space, with the market square retained but made pedestrian-friendly.",
    trap: "现在时和过去时混用；或只写变化不写位置关系（north/south/next to）。"
  },
  {
    id: "t6", taskType: 1, title: "大学专业人数", theme: "教育", chartKind: "table",
    prompt: "The table below shows the number of students enrolled in four university subjects in Country X in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: {
      title: "Student enrolment by subject, Country X",
      unit: "students",
      columns: ["Subject", "2015", "2025"],
      rows: [
        ["Business", "2,100", "2,800"],
        ["Engineering", "1,800", "2,400"],
        ["Education", "1,200", "900"],
        ["Arts", "900", "1,000"]
      ],
      note: "Figures are rounded to the nearest hundred."
    },
    guide: "表格题：先写整体（Business 最多、Education 下降），再比较增长幅度。注意绝对数字与百分比变化的区别。",
    outline: [
      { label: "开头", ideas: "改写：四个专业、两个年份、学生人数。" },
      { label: "Overview", ideas: "Business 始终最多；Engineering 增长显著；Education 下降；Arts 小幅上升。" },
      { label: "主体 1", ideas: "Business 2,100→2,800；Engineering 1,800→2,400（增长 600）。" },
      { label: "主体 2", ideas: "Education 1,200→900；Arts 900→1,000，仍最少。" }
    ],
    phrases: ["the largest number of", "increase from ... to ...", "a rise of", "the only subject to fall", "remain the least popular", "in both years", "enrolment figures"],
    sampleOverview: "Overall, Business remained the most popular subject and Engineering grew substantially, while Education was the only subject to lose students.",
    trap: "把数字读错（2,100 = two thousand one hundred，不是 twenty-one hundred 也可以但要一致）；只列数字不比较。"
  },
  {
    id: "t7", taskType: 1, title: "休闲花费变化", theme: "生活", chartKind: "line",
    prompt: "The line graph below shows the average monthly spending on three leisure activities in Country X between 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: {
      title: "Average monthly spending on leisure activities, Country X ($)",
      unit: "$",
      xLabels: ["2015", "2018", "2021", "2025"],
      series: [
        { name: "Eating out", values: [70, 85, 92, 110] },
        { name: "Cinema", values: [25, 22, 18, 20] },
        { name: "Sports", values: [30, 38, 45, 52] }
      ]
    },
    guide: "先写 eating out 始终最高且增长最多；sports 稳定上升；cinema 下降后略回升。注意金额单位。",
    outline: [
      { label: "开头", ideas: "改写：三项活动、每月平均花费、2015–2025。" },
      { label: "Overview", ideas: "Eating out 始终最高，sports 增长，cinema 下降后小幅回升。" },
      { label: "主体 1", ideas: "Eating out $70→$110；sports $30→$52。" },
      { label: "主体 2", ideas: "Cinema $25→$18（2021）→$20（2025），始终最低。" }
    ],
    phrases: ["average monthly spending", "increase steadily", "reach a peak of", "fall to a low of", "recover slightly", "the highest figure", "spending on"],
    sampleOverview: "Overall, spending on eating out and sports rose over the period, with eating out remaining the largest category, while cinema spending declined and then recovered slightly.",
    trap: "数字单位漏写 $；或把 cinema 的中间下降写成一直下降。"
  },
  {
    id: "t8", taskType: 1, title: "速溶咖啡生产流程", theme: "生产", chartKind: "process",
    prompt: "The diagram below shows the production of instant coffee. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: {
      title: "How instant coffee is produced",
      unit: "",
      steps: [
        "Coffee beans are harvested by hand or machine",
        "Beans are dried in the sun or in drying machines",
        "Beans are roasted at high temperatures",
        "Roasted beans are ground into a fine powder",
        "Hot water is passed through the powder to extract flavour",
        "The extract is freeze-dried into granules",
        "Granules are packed into jars and sent to retailers"
      ]
    },
    guide: "同是流程图，但这次是线性生产而非循环。合并为 4 个阶段：收获干燥 → 烘焙研磨 → 萃取冻干 → 包装分销。注意被动语态。",
    outline: [
      { label: "开头", ideas: "改写：速溶咖啡从咖啡豆到罐装。" },
      { label: "Overview", ideas: "线性过程，核心是提取与冻干；最终产品便于储存和运输。" },
      { label: "主体", ideas: "按阶段写，合并相邻步骤；使用 first / next / after that / finally。" }
    ],
    phrases: ["at the first stage", "are harvested", "are roasted", "are ground into", "is freeze-dried", "are packed into", "are distributed to"],
    sampleOverview: "Overall, instant coffee is made through a linear process that turns fresh beans into dry granules, which are then packaged and distributed.",
    trap: "忘记最终阶段（packing/distribution）；或描述成循环。"
  },
  {
    id: "t9", taskType: 1, title: "四国回收率", theme: "环境", chartKind: "bar",
    prompt: "The bar chart below shows the percentage of household waste recycled in four countries in 2010 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: {
      title: "Household waste recycled in four countries, 2010 and 2025 (%)",
      unit: "%",
      categories: ["Sweden", "Germany", "UK", "USA"],
      series: [
        { name: "2010", values: [40, 45, 32, 25] },
        { name: "2025", values: [62, 68, 44, 35] }
      ]
    },
    guide: "四个国家、两个年份。先写整体：全部上升；Germany 始终最高；USA 始终最低；UK 增长百分比较大但起点低。",
    outline: [
      { label: "开头", ideas: "改写：四国、家庭垃圾回收率、2010/2025。" },
      { label: "Overview", ideas: "所有国家都上升；Germany 最高；USA 最低；差距仍然明显。" },
      { label: "主体 1", ideas: "Germany 45→68；Sweden 40→62（+22 个百分点）。" },
      { label: "主体 2", ideas: "UK 32→44（+12）；USA 25→35（+10）；2025 年 UK 仍高于 USA 9 个百分点。" }
    ],
    phrases: ["recycling rates", "rise across all four countries", "the highest rate", "the lowest figure", "an increase of", "percentage points", "the gap between"],
    sampleOverview: "Overall, recycling rates increased in every country, but Germany and Sweden remained far ahead, while the USA had the lowest rate in both years.",
    trap: "写成“USA 增长了 10%”而不是“上升了 10 个百分点”；或忽略 2010/2025 两个年份的对比。"
  },
  {
    id: "t10", taskType: 1, title: "成人教育参与率", theme: "教育", chartKind: "table",
    prompt: "The table below shows the percentage of adults who took part in four types of education in Country X in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: {
      title: "Adults taking part in education, Country X (%)",
      unit: "%",
      columns: ["Type of education", "2015", "2025"],
      rows: [
        ["Vocational training", "22%", "30%"],
        ["University courses", "15%", "18%"],
        ["Online courses", "10%", "35%"],
        ["Leisure classes", "20%", "18%"]
      ],
      note: "Adults aged 25–64; participants could choose more than one type."
    },
    guide: "表格中的 “participants could choose more than one type” 很重要：百分比相加不等于 100%。写 overall 时不要计算“总参与率”。",
    outline: [
      { label: "开头", ideas: "改写：四类成人教育、2015/2025、可多选。" },
      { label: "Overview", ideas: "Online 增长最猛，成为最受欢迎；vocational 上升；university 小幅上升；leisure 略降。" },
      { label: "主体 1", ideas: "Online 10%→35%（+25 个百分点）；vocational 22%→30%。" },
      { label: "主体 2", ideas: "University 15%→18%；leisure 20%→18%，均低于前两类。" }
    ],
    phrases: ["take part in", "the most common type", "a threefold increase", "rise by 25 percentage points", "a slight decline", "respondents could select more than one option", "participation rates"],
    sampleOverview: "Overall, online courses grew fastest and became the most common form of adult education, while vocational training also rose and leisure classes declined slightly.",
    trap: "把四类百分比相加，误以为总和是 100%；或忽略了题目可多选的说明。"
  },
  {
    id: "t11", taskType: 1, title: "图书馆改造", theme: "教育与空间", chartKind: "image",
    prompt: "The maps below show the layout of a college library in 2010 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150, suggestedMinutes: 20,
    chart: { src: "./assets/maps/library.svg", alt: "College library layout in 2010 and 2025" },
    guide: "地图题：先写整体变化（更开放、更多小组学习与数字资源，安静区缩小），再按方位比较。注意 library 的 entrance 和中央服务台位置是否改变。",
    outline: [
      { label: "开头", ideas: "改写：学院图书馆 2010 vs 2025。" },
      { label: "Overview", ideas: "图书馆变得更开放、更数字化、更适合小组学习；安静阅读区缩小。" },
      { label: "主体 1", ideas: "入口右侧的 computer room → group study rooms；central service desk 保留/改造。" },
      { label: "主体 2", ideas: "左侧 quiet zone 缩小，café 新增；书架减少，研究桌/电源增加。" }
    ],
    phrases: ["be converted into", "be enlarged", "be reduced in size", "a new café", "be retained", "the central service desk", "group study rooms", "on the left/right of"],
    sampleOverview: "Overall, the library was transformed from a quiet, book-centred space into a more open and social learning environment, with fewer shelves and more group-study areas.",
    trap: "忽略位置的变化而只列“多了什么”；或时态混乱。"
  }
];
