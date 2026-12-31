// Exam registration information for the Chengdu test taker.
// The user starts the 90-day plan on 2027-01-01 and targets IDP Chengdu
// Wuhou on 2027-04-03. Day 90 is 2027-03-31; 4/1-4/2 are buffer days.
// This is a planning target; exact session time and seats must be checked
// in the IDP system before booking. IDP April-June 2027 registration opened
// in December 2026. Training standard is 8.0; real-exam goal is 7.5.
export const BOOKING = [
  {
    id: "b1",
    title: "成都考位（可选，想报时再报）",
    kicker: "EXAM BOOKING",
    registrationOpened: "2026-12-11",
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
    availabilityNote: "目标日暂定 2027-04-03（周六）。IDP 2027 年 4 月均可报名考试，具体成都武侯时段和余位尚未核对，报名前以 IDP 系统实时显示为准。实考目标 7.5，训练按 8.0。",
    deadlineNote: "IDP 官方规则：考试日前 4 日（含）24:00 截止报名；按其官方示例折算，4/3 场最晚约 2027-03-29 24:00。以报名系统实时显示为准。",
    scheduleNote: "90 天计划到 2027-03-31，4/1–4/2 留作缓冲，4/3 是计划结束后的第一个周末。IDP 4 月可报名日期较多，成都武侯具体时段以系统为准。",
    bcBackup: {
      date: "2027-04-03",
      deadline: "2027-03-29",
      note: "如果 IDP 4/3 没位，可以查 BC/NEEA 同日或附近日期是否有成都场次；成都具体考点以 NEEA 系统为准。"
    },
    fallbackDates: ["2027-04-03", "2027-04-04", "2027-04-06", "2027-04-07", "2027-04-08", "2027-04-10", "2027-04-11", "2027-04-13", "2027-04-14", "2027-04-15"],
    steps: [
      "打开 IDP 成都武侯 A 类考位页（已筛选四川省 / 成都市 / 成都武侯 / 学术类）。",
      "查看 2027-04-03（周六）场次和具体时段，点「查看」；锁定考位后通常只有 30 分钟支付时间。",
      "提前准备身份证件、邮箱和支付方式，按页面填写个人信息。",
      "支付报名费 1,990 元后保存确认邮件和报名号。",
      "若 4/3 没位：先看 IDP 的 4/4、4/6、4/7 等日期；BC/NEEA 可作为备用，并在设置里同步改考试日。"
    ]
  }
];
