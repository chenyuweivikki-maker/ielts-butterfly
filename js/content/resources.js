// Verified sources for the plan. The app reviews original simulated questions;
// authentic Cambridge papers must be purchased/used separately.
export const RESOURCES = {
  updated: "2026-12-15",
  note: "计划里的真题日使用剑桥雅思 21 Academic Test 1–4，另用剑桥 20 Test 1 做听力加练。App 内的练习题是原创仿真题，不是考场原题；最新真题请以纸质书和官方免费练习为准。",
  groups: [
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
          url: "https://www.cambridge.org/ag/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-20-practice-tests"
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
