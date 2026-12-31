// Exam registration information for the Chengdu test taker.
// The user starts the 60-day plan on 2027-01-01. The first IDP target date
// after Day 60 and the buffer window is 2027-03-06. This is a planning target;
// the exact session time and Chengdu Wuhou seats must be checked in the IDP
// system before booking. IDP's Q1 2027 registration opened in late November 2026.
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
    availabilityNote: "目标日暂定 2027-03-06（周六）。IDP 2027 年 3 月机考日历显示 3/6 有场次；成都武侯的具体时段和余位尚未核对，报名前以 IDP 系统实时显示为准。",
    deadlineNote: "IDP 官方规则：考试日前 4 日（含）24:00 截止报名；按其官方示例折算，3/6 场最晚约 2027-03-01 24:00。以报名系统实时显示为准。",
    scheduleNote: "60 天计划到 2027-03-01，3/2–3/5 留作缓冲，3/6 是计划结束后的第一个周末。IDP 3 月机考日历显示 3/6 有场次，成都武侯具体时段以系统为准。",
    bcBackup: {
      date: "2027-03-06",
      deadline: "2027-03-01",
      note: "如果 IDP 3/6 没位，可以查 BC/NEEA 3/6 是否有成都场次；成都具体考点以 NEEA 系统为准。"
    },
    fallbackDates: ["2027-03-06", "2027-03-07", "2027-03-09", "2027-03-10", "2027-03-11", "2027-03-12", "2027-03-13", "2027-03-14", "2027-03-16", "2027-03-17"],
    steps: [
      "打开 IDP 成都武侯 A 类考位页（已筛选四川省 / 成都市 / 成都武侯 / 学术类）。",
      "查看 2027-03-06（周六）场次和具体时段，点「查看」；锁定考位后通常只有 30 分钟支付时间。",
      "提前准备身份证件、邮箱和支付方式，按页面填写个人信息。",
      "支付报名费 1,990 元后保存确认邮件和报名号。",
      "若 3/6 没位：先看 IDP 的 3/7、3/9、3/10 等日期；BC/NEEA 可作为备用，并在设置里同步改考试日。"
    ]
  }
];
