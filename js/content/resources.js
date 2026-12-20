// Verified sources for the plan. The app reviews original simulated questions;
// authentic Cambridge papers must be purchased/used separately.
export const RESOURCES = {
  updated: "2026-12-20",
  note: "计划里的真题日使用剑桥雅思 21 Academic Test 1–4，另用剑桥 20 Test 1 做听力加练。App 内的练习题是原创仿真题，不是考场原题；最新真题请以纸质书和官方免费练习为准。",
  groups: [
    {
      title: "考试报名 · 成都（目标 2027 年 2 月 19 日 IDP 场；报名可选）",
      items: [
        {
          id: "idp-chengdu-dates", tag: "目标 · 2/19 14:00", title: "IDP 成都武侯 A 类考位（已按成都/考点/学术类筛选）",
          detail: "截至 2026-12-20 查询，IDP 官网显示 2027-02-19（周五）14:00 成都武侯 A 类尚有考位；这是按 12/20 起算保留完整 60 天计划+1 天缓冲的目标日。你还没报名也不用急，计划和学习记录都不受影响；以系统实时余位为准。",
          url: "https://www.idpielts.cn/test-dates/?pro=510000&city=510100&kdId=73fc2b95-5621-6101-9186-b14d86f033e9&testType=22"
        },
        {
          id: "idp-faq", tag: "报名规则", title: "IDP 雅思常见问题（含报名截止规则）",
          detail: "IDP 官方规则：考试日前 4 日（含）24:00 截止；按其官方示例，2/19 场最晚为 2027-02-14 24:00。选考位后通常需在 30 分钟内支付。以报名系统为准。",
          url: "https://www.idpielts.cn/common-questions/"
        },
        {
          id: "idp-register", tag: "IDP 报名", title: "IDP 雅思报名官网",
          detail: "IDP 是另一套官方报名入口；成都有武侯机考中心。BC 和 IDP 二选一即可，不要重复注册。",
          url: "https://www.idpielts.cn/"
        },
        {
          id: "idp-wuhou", tag: "成都考点", title: "IDP 成都武侯机考中心",
          detail: "成都市武侯区人民南路四段三号来福士广场 T2 塔 6 层。BC/NEEA 常见考点：四川大学、电子科技大学、成都大学、西南财经大学；以报名系统实时显示为准。",
          url: "https://ielts.org/test-centres/idp-ielts-china-chengdu-wuhou"
        },
        {
          id: "neea-register", tag: "BC 备用", title: "BC/NEEA 报名官网（备用：2/18 场）",
          detail: "BC/NEEA 2027 年 2 月 2/13、2/14 无场次，2/15 起有场次；2/18（周四）正好是 2026-12-20 起算 60 天，报名截止 2/15。若 IDP 2/19 没位，才切到 BC，并在设置里同步改考试日。",
          url: "https://ielts.neea.edu.cn/"
        },
        {
          id: "neea-2027", tag: "BC 官方日程", title: "2027 年 BC/NEEA 雅思考试报名安排",
          detail: "BC 机考 2027 年 1–3 月：2/15–2/21、2/23–2/26 有场次；2/13、2/14 无场次。2/18 场报名截止 2/15。",
          url: "https://news.neea.cn/IELTS/zh_CN/61CA5649DF14AA9DE063C446C80ABCED.html"
        }
      ]
    },
    {
      title: "纸质真题（建议买这两本）",
      items: [
        {
          id: "cam21", tag: "主用 · 2026 最新", title: "Cambridge IELTS 21 Academic",
          detail: "2026 年 7 月出版，含 4 套完整学术类真题。计划中的第 7/14/21/28/35/42/49/56 天会用到 Test 1–4；第 59 天会用到 Test 4 的写作。",
          url: "https://shop.cambridge.org/english/product/2700255600"
        },
        {
          id: "cam20", tag: "加练", title: "Cambridge IELTS 20 Academic",
          detail: "2025 年出版。计划第 58 天使用 Test 1 听力；如果没有，可改用剑桥 21 Test 4 的听力重做或官方免费听力练习。",
          url: "https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-20-practice-test"
        }
      ]
    },
    {
      title: "官方免费练习",
      items: [
        {
          id: "bc-academic", tag: "免费", title: "British Council · Academic 免费模考练习",
          detail: "官方免费 Academic 练习，含听说读写分项和 Mini Mock。计划里的 p-bc-reading 任务会用它。",
          url: "https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic"
        },
        {
          id: "bc-ready", tag: "免费", title: "IELTS Ready · 免费迷你模考",
          detail: "British Council 的免费备考平台，提供 Express/Mini Mock 和个性化反馈。可以当作额外的限时练习。",
          url: "https://takeielts.britishcouncil.org/prepare"
        },
        {
          id: "ielts-sample", tag: "官方样题", title: "IELTS 官方 Sample Test Questions",
          detail: "官方样题页面，适合核对真实题型和界面形式。",
          url: "https://ielts.org/take-a-test/preparation-resources/sample-test-questions"
        }
      ]
    },
    {
      title: "更多免费加练与工具（按你的薄弱项选 1–2 个）",
      items: [
        {
          id: "bc-familiarisation", tag: "官方 · 机考", title: "British Council · IELTS on computer familiarisation test",
          detail: "免费机考熟悉测试：真实机考界面、计时和听力阅读自动判分，写作不评分。你的场次是机考，至少做一次熟悉界面和耳机。",
          url: "https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test"
        },
        {
          id: "idp-prepare", tag: "IDP · 免费备考中心", title: "IELTS Prepare by IDP",
          detail: "IDP 的官方免费备考中心：模拟题、视频、文章、播客和机考练习。你报的是 IDP 场，优先从这里找机考样题和考前活动。",
          url: "https://ielts.idp.com/prepare"
        },
        {
          id: "bc-prep-app", tag: "官方 App", title: "British Council · IELTS Prep App",
          detail: "免费练听力和口语：题型、听力/口语练习、语法讲解、评分标准介绍和考试当天提示；适合通勤时用。",
          url: "https://takeielts.britishcouncil.org/take-ielts/prepare/free-apps"
        },
        {
          id: "understanding-ielts", tag: "BC · 免费课程", title: "Understanding IELTS（British Council × FutureLearn）",
          detail: "四门免费课程系统讲听力、阅读、写作、口语和评分标准。时间紧时只挑你的弱项看，不要用它替代每天做题。",
          url: "https://www.futurelearn.com/experttracks/ielts-preparation"
        },
        {
          id: "write-improve", tag: "剑桥 · 写作反馈", title: "Write & Improve with Cambridge",
          detail: "剑桥开发的免费写作自动反馈工具，可以按练习级别看问题；IELTS Test Zone 是付费专项。先用免费版练句子和段落，再回 App 让 AI 老师按 IELTS 标准批改。",
          url: "https://writeandimprove.com/"
        },
        {
          id: "phrasebank", tag: "学术写作", title: "Academic Phrasebank · University of Manchester",
          detail: "学术写作常用句型库：引用、对比、因果、举例、结论。适合 Task 2 的学术表达，但不要整段照搬，要换成自己的内容。",
          url: "https://www.phrasebank.manchester.ac.uk/"
        },
        {
          id: "bbc-6min", tag: "非官方 · 听力", title: "BBC Learning English · 6 Minute English",
          detail: "每周一集短音频，练不同口音、词汇和话题；适合通勤泛听和精听，不替代剑桥真题。",
          url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english"
        },
        {
          id: "youglish", tag: "非官方 · 发音", title: "YouGlish",
          detail: "输入单词或短语，听不同母语者在真实视频里的发音；适合口语跟读、重音和连读检查。",
          url: "https://youglish.com/"
        }
      ]
    },
    {
      title: "评分标准与近期考情",
      items: [
        {
          id: "bc-assessment", tag: "官方评分", title: "IELTS 如何评分 · 四项标准",
          detail: "Band descriptors 和评分规则。写作/口语的 AI 评分会参考这四项，但 AI 不是官方考官。",
          url: "https://takeielts.britishcouncil.org/results/how-is-ielts-assessed"
        },
        {
          id: "ielts-teachers", tag: "官方 PDF", title: "IELTS Teachers' Guide（含 Writing/Speaking 描述）",
          detail: "ielts.org 的官方教师指南，含写作与口语的 band descriptors 摘要。",
          url: "https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-for-teachers/ielts-teachers-guide.pdf"
        },
        {
          id: "recent-topics", tag: "非官方 · 仅看趋势", title: "IELTS-Blog · Recent IELTS Exams",
          detail: "考生回忆的近期口写题目。用来了解话题分布（AI、医疗、体育赞助等），不要背答案；回忆版不等于真题原文。",
          url: "https://www.ielts-blog.com/category/recent-ielts-exams/"
        }
      ]
    }
  ]
};
