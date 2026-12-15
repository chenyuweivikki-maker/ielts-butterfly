// Exam registration information for the Chengdu test taker.
// The user wants the test in 60 days: 2026-12-15 + 60 = 2027-02-13.
// BC/NEEA has no 13 February session in 2027, but IDP Chengdu Wuhou has
// 2027-02-13 14:00 Academic (checked in the official IDP test-date search on
// 2026-12-15). IDP's Q1 2027 registration opened in late November 2026.
export const BOOKING = [
  {
    id: "b1",
    title: "锁定成都考位 · 2027-02-13",
    kicker: "EXAM BOOKING",
    registrationOpened: "2026-11-24",
    fee: "1,990 元",
    idpDatesUrl: "https://www.idpielts.cn/test-dates/?pro=510000&city=510100&kdId=73fc2b95-5621-6101-9186-b14d86f033e9&testType=22",
    idpFaqUrl: "https://www.idpielts.cn/common-questions/",
    nneaUrl: "https://ielts.neea.edu.cn/",
    idpUrl: "https://www.idpielts.cn/",
    idpCentreUrl: "https://ielts.org/test-centres/idp-ielts-china-chengdu-wuhou",
    nneaNotice: "https://news.neea.cn/IELTS/zh_CN/61CA5649DF14AA9DE063C446C80ABCED.html",
    feeNotice: "https://ielts.neea.cn/fee_cn.html",
    idpCentreName: "IDP 雅思成都武侯区考点（来福士广场 T2 塔 6 层）",
    idpAddress: "成都市武侯区人民南路四段三号来福士广场 T2 塔 6 层",
    bcCentres: ["四川大学（望江校区）", "电子科技大学", "成都大学", "西南财经大学（光华校区）"],
    availabilityNote: "截至 2026-12-15 查询，IDP 官网显示成都武侯考点 A 类 2027-02-13 14:00 场尚有考位；考位实时变化，请尽快锁定。",
    deadlineNote: "IDP 官方规则：考试日前 4 日（含）24:00 截止报名；按其官方示例，2/13 场最晚为 2027-02-08 24:00。以报名系统实时显示为准。",
    scheduleNote: "IDP 成都武侯 A 类：2/13（周六）14:00 有场次；2/5–2/10 为春节假期无场次。BC/NEEA 的 2 月场次里没有 2/13，最近是 2/15。",
    bcBackup: { date: "2027-02-15", deadline: "2027-02-12", note: "2/15（周一）BC/NEEA 场，报名截止 2/12。" },
    fallbackDates: ["2027-02-14", "2027-02-15", "2027-02-16", "2027-02-17", "2027-02-18", "2027-02-19", "2027-02-20", "2027-02-21", "2027-02-23", "2027-02-24", "2027-02-25", "2027-02-26"],
    steps: [
      "打开 IDP 成都武侯 A 类考位页（已筛选四川省 / 成都市 / 成都武侯 / 学术类）。",
      "找到 2027-02-13（周六）14:00 场，点「查看」；锁定考位后通常只有 30 分钟支付时间。",
      "提前准备身份证件、邮箱和支付方式，按页面填写个人信息。",
      "支付报名费 1,990 元后保存确认邮件和报名号。",
      "若 2/13 没位：先看 IDP 的 2/14、2/15 等日期；BC/NEEA 2/15 可作为备用（报名截止 2/12，需在设置里改考试日）。"
    ]
  }
];
