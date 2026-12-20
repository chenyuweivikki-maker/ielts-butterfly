// Exam registration information for the Chengdu test taker.
// The user restarts on 2026-12-20. The next IDP Chengdu Wuhou date that preserves
// the full 60-day plan plus one buffer day is 2027-02-19 14:00 (checked in the
// official IDP test-date search on 2026-12-20). 2027-02-18 is the buffer day.
// IDP's Q1 2027 registration opened in late November 2026.
export const BOOKING = [
  {
    id: "b1",
    title: "成都考位（可选，想报时再报）",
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
    availabilityNote: "截至 2026-12-20 查询，IDP 官网显示成都武侯考点 A 类 2027-02-19 14:00 场尚有考位；这是当前目标日，报名前以官网实时显示为准。",
    deadlineNote: "IDP 官方规则：考试日前 4 日（含）24:00 截止报名；按其官方示例折算，2/19 场最晚为 2027-02-14 24:00。以报名系统实时显示为准。",
    scheduleNote: "IDP 成都武侯 A 类 2 月有 2/12、2/13、2/14、2/17、2/18、2/19、2/20、2/21、2/24–2/28 等场次；2/15、2/16 没有 IDP 场次，2/5–2/10 为春节假期。2/18 是 60 天计划结束后的缓冲日；BC/NEEA 2/18 正好是 2026-12-20 起算 60 天。",
    bcBackup: { date: "2027-02-18", deadline: "2027-02-15", note: "2/18（周四）BC/NEEA 有全国考期；成都具体考点以 NEEA 系统为准，报名截止 2/15。" },
    fallbackDates: ["2027-02-14", "2027-02-17", "2027-02-18", "2027-02-19", "2027-02-20", "2027-02-21", "2027-02-24", "2027-02-25", "2027-02-26", "2027-02-27", "2027-02-28"],
    steps: [
      "打开 IDP 成都武侯 A 类考位页（已筛选四川省 / 成都市 / 成都武侯 / 学术类）。",
      "找到 2027-02-19（周五）14:00 场，点「查看」；锁定考位后通常只有 30 分钟支付时间。",
      "提前准备身份证件、邮箱和支付方式，按页面填写个人信息。",
      "支付报名费 1,990 元后保存确认邮件和报名号。",
      "若 2/19 没位：先看 IDP 的 2/18、2/20、2/21 等日期；BC/NEEA 2/18 可作为正好 60 天的备用（报名截止 2/15，需在设置里改考试日）。"
    ]
  }
];
