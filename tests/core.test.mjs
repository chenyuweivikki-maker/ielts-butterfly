import test from "node:test";
import assert from "node:assert/strict";
import {
  overallBand, listeningBand, readingBand, normalizeAnswer, isAnswerCorrect,
  calcCurrentStreak, calcBestStreak, addDays, diffDays, TARGET_SUM, TARGET_COMBO, TARGET_OVERALL, EXAM_GOAL_OVERALL, EXAM_DEFAULTS, THEMES
} from "../js/core.js";
import { PLAN, TASKS, PHASES, WEEKS, getDay, setFocusSkillOrder } from "../js/plan.js";
import { DATA } from "../js/content/index.js";
import { WORDS, WRITING_PHRASES } from "../js/content/words.js";
import { FULL_WORDS } from "../js/content/words-full.js";
import { buildWordDeck, newCardsForDay, WORD_BANK_SIZES, FULL_WORD_NEW_PER_DAY, loadFullBank } from "../js/words.js";
import { FOCUS_DRILLS, focusDrillFor, focusDrillsFor } from "../js/content/focus.js";
import { STRATEGIES, STRATEGY_GROUPS, STRATEGY_SOURCES, strategyForDay, strategyForTask } from "../js/content/strategies.js";
import { EXAM_KEYS, EXAM_FLOW, EXAM_SOURCES, ANSWER_GROUPS, OFFICIAL_ANSWERS } from "../js/content/exam.js";
import { initState, getState, replaceState, getAbility, getAnswerSheet, setAnswerSheetAnswer, setWritingAnswer, clearAnswerSheetSection, restorePlacement, tasksDoneForDay, syncTodayCheckin, shiftPlanFromDay, setAISettings, markAIKeyVerified, exportPayload, DEFAULT_AI_PROXY, recordWordReview, setRealtimeSettings } from "../js/store.js";

await loadFullBank();

test("overall band follows IELTS rounding", () => {
  assert.equal(overallBand(7.25), 7.5);
  assert.equal(overallBand(7.125), 7.0);
  assert.equal(overallBand(6.875), 7.0);
  assert.equal(overallBand(7.625), 7.5);
  assert.equal(overallBand(7.375), 7.5);
});

test("listening and academic reading raw score conversion", () => {
  assert.equal(listeningBand(32), 7.5);
  assert.equal(listeningBand(35), 8.0);
  assert.equal(listeningBand(39), 9.0);
  assert.equal(readingBand(35), 8.0);
  assert.equal(readingBand(33), 7.5);
  assert.equal(readingBand(30), 7.0);
  assert.equal(readingBand(23), 6.0);
});

test("plan has 90 days and 310 tasks, with five full checkpoints and a booking task", () => {
  assert.equal(PLAN.length, 90);
  assert.equal(TASKS.length, 310);
  assert.equal(PLAN.filter((d) => d.mock).length, 5);
  assert.equal(PLAN.reduce((sum, d) => sum + d.tasks.length, 0), 310);
  assert.deepEqual(PLAN.filter((d) => d.mock).map((d) => d.day), [31, 45, 59, 73, 87]);
  assert.ok(PLAN.filter((d) => d.day <= 30).every((d) => !d.mock), "no mock before the first month ends");
  assert.deepEqual(PLAN.filter((d) => d.mock).map((d) => d.tasks.find((t) => t.type === "mock").ref), ["m21-1-full", "m21-2-full", "m21-3-full", "m21-4-full", "m20-1-full"]);
  assert.equal(PHASES.length, 6);
  assert.equal(WEEKS.length, 13);
  for (const day of PLAN.filter((d) => d.mock)) {
    assert.ok(day.tasks.some((t) => t.type === "speaking" && t.ref >= "s25" && t.ref <= "s29"), `day ${day.day} needs a full speaking mock`);
  }
  const booking = TASKS.find((task) => task.type === "booking");
  assert.ok(booking);
  assert.equal(booking.day, 1);
  assert.equal(booking.id, "d01-5");
  assert.equal(booking.optional, true);
  assert.equal(tasksDoneForDay(1).total, 4);
});

test("placement uses four diagnostic tasks from the first two days", () => {
  const diagnostics = TASKS.filter((task) => task.diagnostic);
  assert.deepEqual(diagnostics.map((task) => task.id), ["d01-2", "d01-3", "d01-4", "d02-2"]);
  assert.deepEqual(diagnostics.map((task) => task.type), ["listening", "reading", "speaking", "writing"]);
  assert.equal(diagnostics.reduce((sum, task) => sum + task.minutes, 0), 90);
});

test("placement-driven focus ordering moves weak-skill tasks first without moving method tasks", () => {
  try {
    setFocusSkillOrder(["speaking", "listening", "reading", "writing"]);
    const day = getDay(1);
    assert.deepEqual(day.tasks.map((task) => task.type), ["words", "speaking", "listening", "reading", "booking"]);
    assert.equal(day.tasks[0].type, "words");
    assert.equal(day.tasks[1].ref, "s1");
  } finally {
    setFocusSkillOrder(null);
  }
  assert.deepEqual(getDay(1).tasks.map((task) => task.type), ["words", "listening", "reading", "speaking", "booking"]);
});

test("optional focus drills have both levels for every skill and follow the weakest skill", () => {
  assert.equal(FOCUS_DRILLS.length, 120);
  for (const skill of ["listening", "reading", "writing", "speaking"]) {
    for (const tier of ["foundation", "refine"]) {
      assert.equal(FOCUS_DRILLS.filter((drill) => drill.skill === skill && drill.tier === tier).length, 15);
    }
  }
  assert.equal(new Set(FOCUS_DRILLS.map((drill) => drill.task.label)).size, 120);
  const ability = { diagnosticsDone: true, weakest: "speaking", gaps: { listening: 1, reading: 1, writing: 0.5, speaking: 1.5 } };
  const first = focusDrillFor(ability, 1);
  const second = focusDrillFor(ability, 2);
  assert.equal(first.skill, "speaking");
  assert.equal(first.tier, "foundation");
  assert.notEqual(first.id, second.id);
  const polish = focusDrillFor({ ...ability, weakest: "writing", gaps: { writing: 0.5 } }, 1);
  assert.equal(polish.tier, "refine");
});

test("the 8.0 route adds two daily drills for the two weakest skills", () => {
  const ability = {
    diagnosticsDone: true, weakest: "writing", weakestSkills: ["writing", "listening"],
    gaps: { listening: 2, reading: 1, writing: 2, speaking: 1 },
    bands: { listening: 6, reading: 7, writing: 5.5, speaking: 6.5 }
  };
  const drills = focusDrillsFor(ability, 1);
  assert.equal(drills.length, 2);
  assert.deepEqual(drills.map((drill) => drill.skill), ["writing", "listening"]);
  assert.equal(drills.reduce((sum, drill) => sum + drill.minutes, 0), 20);
  assert.notEqual(focusDrillsFor(ability, 2)[0].id, drills[0].id);
});

test("the strategy playbook has 41 sourced tips across all exam areas", () => {
  assert.equal(STRATEGIES.length, 41);
  assert.deepEqual(STRATEGY_GROUPS.map((group) => group.id), ["general", "computer", "listening", "reading", "writing", "speaking"]);
  const expected = { general: 6, computer: 6, listening: 8, reading: 8, writing: 6, speaking: 7 };
  for (const group of STRATEGY_GROUPS) {
    assert.equal(STRATEGIES.filter((item) => item.group === group.id).length, expected[group.id]);
    for (const sourceId of group.sources) assert.ok(STRATEGY_SOURCES[sourceId], `${sourceId} missing`);
  }
  assert.equal(STRATEGIES.filter((item) => item.fieldNote).length, 5);
  for (const item of STRATEGIES.filter((entry) => entry.fieldNote)) {
    assert.ok(STRATEGY_GROUPS.find((group) => group.id === item.group).sources.some((id) => id.startsWith("xhs")), `${item.id} has no XHS source`);
  }
  for (const item of STRATEGIES) {
    assert.ok(item.id && item.title && item.body);
    assert.ok(STRATEGY_SOURCES[STRATEGY_GROUPS.find((group) => group.id === item.group).sources[0]].url.startsWith("https://"));
  }
});

test("daily and post-task strategies stay relevant to the day/task", () => {
  const listening = strategyForTask({ id: "d01-2", type: "listening" });
  assert.equal(listening.group, "listening");
  assert.equal(strategyForTask({ id: "d01-5", type: "booking" }), null);
  const mock = strategyForTask({ id: "d30-2", type: "mock" });
  assert.equal(mock.group, "computer");
  const day = strategyForDay(
    { day: 3, tasks: [{ skill: "L" }, { skill: "S" }, { skill: "G" }, { skill: "V" }] },
    { diagnosticsDone: true, weakest: "speaking" }
  );
  assert.equal(day.group, "speaking");
});

test("strategy tips match the task subtype instead of showing irrelevant tips", () => {
  const samples = [
    { type: "writing", title: "Task 1 线图：电力结构变化", avoid: "task2" },
    { type: "writing", title: "Task 2 审题：大学该免费吗", avoid: "task1" },
    { type: "reading", title: "阅读 · T/F/NG 专项", avoid: "matching" },
    { type: "reading", title: "阅读 · 段落标题", avoid: "tfng" },
    { type: "listening", title: "听力 · Part 2 地图", avoid: "numbers" },
    { type: "listening", title: "听力 · Part 1 表格", avoid: "map" },
    { type: "speaking", title: "口语 · Part 1：Hometown", avoid: "part2" },
    { type: "speaking", title: "口语 · Part 2：一次经历", avoid: "part3" }
  ];
  for (const sample of samples) {
    for (let index = 0; index < 24; index += 1) {
      const tip = strategyForTask({ id: `sample-${index}`, ...sample });
      assert.ok(!(tip.tags || []).includes(sample.avoid), `${sample.title} got ${tip.id}`);
    }
  }
  const day4 = strategyForDay(
    { day: 4, tasks: [{ skill: "W", title: "Task 2 审题" }, { skill: "R", title: "T/F/NG 专项" }] },
    { diagnosticsDone: true, weakest: "writing" }
  );
  assert.ok(!(day4.tags || []).includes("task1"));
});

test("the computer-delivered exam page covers the full flow and a complete answer sheet", () => {
  assert.equal(EXAM_KEYS.length, 4);
  assert.equal(EXAM_FLOW.length, 8);
  for (const step of EXAM_FLOW) {
    assert.ok(step.title && step.bullets.length >= 3);
    for (const sourceId of step.sources) assert.ok(EXAM_SOURCES[sourceId], `${sourceId} missing`);
  }
  const total = (groups) => groups.reduce((sum, group) => sum + (group.to - group.from + 1), 0);
  assert.equal(total(ANSWER_GROUPS.listening), 40);
  assert.equal(total(ANSWER_GROUPS.reading), 40);
  assert.equal(ANSWER_GROUPS.listening[0].from, 1);
  assert.equal(ANSWER_GROUPS.reading.at(-1).to, 40);
  assert.ok(OFFICIAL_ANSWERS.length >= 4);
});

test("the practice answer sheet saves and clears each section independently", () => {
  initState();
  clearAnswerSheetSection("listening");
  clearAnswerSheetSection("reading");
  clearAnswerSheetSection("writing");
  setAnswerSheetAnswer("listening", 1, "37");
  setAnswerSheetAnswer("listening", 40, "photos");
  setAnswerSheetAnswer("reading", 13, "TRUE");
  setWritingAnswer("task1", "The chart shows...");
  const sheet = getAnswerSheet();
  assert.equal(sheet.listening[0], "37");
  assert.equal(sheet.listening[39], "photos");
  assert.equal(sheet.reading[12], "TRUE");
  assert.equal(sheet.writing.task1, "The chart shows...");
  clearAnswerSheetSection("reading");
  assert.equal(getAnswerSheet().reading.every((value) => value === ""), true);
  assert.equal(getAnswerSheet().listening[0], "37");
  clearAnswerSheetSection("writing");
  assert.equal(getAnswerSheet().writing.task1, "");
  clearAnswerSheetSection("listening");
});

test("tied target gaps prioritize the lower current band and both skills are flagged", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.completedTasks = Object.fromEntries(TASKS.filter((task) => task.diagnostic).map((task) => [task.id, { completedAt: new Date().toISOString(), coins: 0 }]));
    next.submissions = {};
    next.setup.baseline = { listening: 6.0, reading: 7.0, writing: 5.5, speaking: 6.5 };
    replaceState(next);
    const ability = getAbility();
    assert.equal(ability.weakest, "writing");
    assert.deepEqual(ability.weakestSkills, ["writing", "listening"]);
  } finally {
    replaceState(original);
  }
});

test("an already-tested learner can restore the four diagnostic bands without retaking", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.completedTasks = {};
    next.submissions = {};
    next.setup.restoredPlacement = null;
    replaceState(next);
    const restored = restorePlacement({ listening: 6.0, reading: 7.0, writing: 5.5, speaking: 6.5 });
    assert.equal(restored.ok, true);
    const ability = getAbility();
    assert.equal(ability.diagnosticsDone, true);
    assert.deepEqual(ability.sources, { listening: "手动恢复", reading: "手动恢复", writing: "手动恢复", speaking: "手动恢复" });
    assert.equal(ability.confidence, "手动恢复");
    assert.equal(ability.weakest, "writing");
    assert.deepEqual(ability.weakestSkills, ["writing", "listening"]);
    assert.equal(TASKS.filter((task) => task.diagnostic).every((task) => Boolean(getState().completedTasks[task.id])), true);
  } finally {
    replaceState(original);
  }
});

test("the legacy workers.dev proxy migrates to the Pages endpoint", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.settings.ai.proxyUrl = "https://ielts-butterfly-ai.chenyuweivikki299.workers.dev";
    next.settings.ai.keyVerifiedAt = "2026-12-18T08:00:00.000Z";
    next.settings.ai.keyVerifiedModel = "claude-test";
    replaceState(next);
    assert.equal(getState().settings.ai.proxyUrl, DEFAULT_AI_PROXY);
    assert.equal(getState().settings.ai.keyVerifiedAt, "");
  } finally {
    replaceState(original);
  }
});

test("AI key verification survives reloads but clears on key/model changes and is stripped from backups", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    setAISettings({ apiKey: "test-key", proxyUrl: "https://example.workers.dev", model: "claude-test" });
    markAIKeyVerified("claude-test");
    assert.ok(getState().settings.ai.keyVerifiedAt);
    const exported = exportPayload();
    assert.equal(exported.settings.ai.apiKey, "");
    assert.equal(exported.settings.ai.keyVerifiedAt, "");
    setAISettings({ model: "claude-other" });
    assert.equal(getState().settings.ai.keyVerifiedAt, "");
  } finally {
    replaceState(original);
  }
});

test("the theme shop is the three light-blue skins", () => {
  assert.deepEqual(THEMES.map((theme) => theme.id), ["sky", "starry", "moon"]);
  assert.deepEqual(THEMES.map((theme) => theme.name), ["晴空蓝", "星河蓝", "月光蓝"]);
});

test("every day has tasks and every resource ref validates", () => {
  for (const day of PLAN) {
    assert.ok(day.tasks.length >= 1, `day ${day.day} has no tasks`);
    assert.ok(day.totalMinutes > 0);
    assert.ok(day.totalMinutes <= (day.mock ? 240 : 130), `day ${day.day} has ${day.totalMinutes} minutes`);
  }
  const contentCount = {
    listening: DATA.listening.length, reading: DATA.reading.length, writing: DATA.writing.length,
    speaking: DATA.speaking.length, vocab: DATA.vocab.length, articles: DATA.articles.length,
    mocks: DATA.mocks.length, papers: DATA.papers.length, booking: DATA.booking.length
  };
  assert.deepEqual(contentCount, { listening: 8, reading: 4, writing: 27, speaking: 29, vocab: 8, articles: 11, mocks: 14, papers: 22, booking: 1 });
});

test("the five checkpoints are real full mocks with L/R/W/S self-scores and full speaking sets", () => {
  const fullMocks = DATA.mocks.filter((item) => item.kind === "full");
  assert.equal(fullMocks.length, 5);
  for (const mock of fullMocks) {
    assert.deepEqual(mock.scoreFields, ["listeningRaw", "readingRaw", "writingSelf", "speakingSelf"]);
  }
  const fullSpeaking = DATA.speaking.filter((item) => item.full);
  assert.equal(fullSpeaking.length, 5);
  for (const item of fullSpeaking) {
    assert.equal(item.part, 0);
    assert.ok(item.part1Questions.length >= 4 && item.part3Questions.length >= 4);
    assert.ok(item.cueCard && item.bullets.length >= 3);
  }
});

test("full Task 2 days get 40 minutes and normal days stay near an hour", () => {
  const write2 = PLAN.flatMap((d) => d.tasks).filter((t) => t.type === "writing" && (t.mode || "full") === "full" && t.title.includes("Task 2"));
  assert.ok(write2.length >= 10);
  for (const task of write2) assert.ok(task.minutes >= 40, `${task.id} is ${task.minutes}`);
  const normal = PLAN.filter((d) => !d.mock);
  const avg = normal.reduce((sum, d) => sum + d.totalMinutes, 0) / normal.length;
  assert.ok(avg >= 55 && avg <= 85, `normal average is ${avg}`);
});

test("answer normalisation forgives case, punctuation, spaces and hyphens", () => {
  assert.equal(normalizeAnswer("New Year's Day"), normalizeAnswer("new years day"));
  assert.equal(normalizeAnswer("long-term"), normalizeAnswer("long term"));
  assert.equal(normalizeAnswer("9:30 p.m."), normalizeAnswer("9.30 pm"));
  assert.equal(isAnswerCorrect({ type: "tfng", answer: "NOT GIVEN" }, "not given"), true);
  assert.equal(isAnswerCorrect({ type: "gap", answers: ["runoff", "run-off"] }, "run off"), true);
  assert.equal(isAnswerCorrect({ type: "mcq", answer: 1, options: ["a", "b"] }, "1"), true);
  assert.equal(isAnswerCorrect({ type: "mcq", answer: 1, options: ["a", "b"] }, "0"), false);
});

test("streak calculation handles today, yesterday and gaps", () => {
  const today = "2026-12-15";
  const set = ["2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"];
  assert.equal(calcCurrentStreak(set, today), 4);
  assert.equal(calcCurrentStreak([...set, today], today), 5);
  assert.equal(calcCurrentStreak(["2026-12-13"], today), 0);
  assert.equal(calcBestStreak([...set, "2026-12-20", "2026-12-21"]), 4);
  assert.equal(diffDays("2026-12-15", addDays("2026-12-15", 60)), 60);
});

test("the 90-day 1/1 start targets IDP 4/3, with exam goal 7.5 and training standard 8.0", () => {
  assert.equal(EXAM_DEFAULTS.city, "成都");
  assert.equal(EXAM_DEFAULTS.provider, "IDP");
  assert.equal(EXAM_DEFAULTS.examDate, "2027-04-03");
  assert.equal(EXAM_DEFAULTS.registrationDeadline, "2027-03-29");
  assert.equal(diffDays("2027-01-01", EXAM_DEFAULTS.examDate), 92);
  assert.equal(diffDays(EXAM_DEFAULTS.registrationDeadline, EXAM_DEFAULTS.examDate), 5);
  assert.equal(EXAM_GOAL_OVERALL, 7.5);
  assert.equal(TARGET_OVERALL, 8.0);
  // Day 90 from 1/1 is 3/31; 4/1-4/2 are buffer days; exam is 4/3.
  assert.equal(addDays("2027-01-01", 89), "2027-03-31");
  assert.equal(addDays("2027-01-01", 90), "2027-04-01");
});

test("a saved 12/20 plan moves to 1/1 and 3/6, keeping real work and dropping auto-filled words", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.setup.startDate = "2026-12-20";
    next.setup.examDate = "2027-02-19";
    next.setup.registrationDeadline = "2027-02-14";
    next.setup.planDates20261220 = true;
    delete next.setup.planDates20270101;
    next.setup.wordStartDay = 12;
    const words = TASKS.filter((task) => task.type === "words").slice(0, 2);
    next.completedTasks = {
      "d01-2": { completedAt: "2026-12-20T08:00:00.000Z", coins: 8 },
      [words[0].id]: { completedAt: "2026-12-31T08:00:00.000Z", coins: 0, legacy: true },
      [words[1].id]: { completedAt: "2026-12-31T08:00:00.000Z", coins: 8 }
    };
    replaceState(next);
    assert.equal(getState().setup.startDate, "2027-01-01");
    assert.equal(getState().setup.examDate, "2027-03-06");
    assert.equal(getState().setup.registrationDeadline, "2027-03-01");
    assert.equal(getState().setup.wordStartDay, 1);
    assert.ok(getState().completedTasks["d01-2"]);
    assert.equal(getState().completedTasks[words[0].id], undefined);
    assert.ok(getState().completedTasks[words[1].id]);
  } finally {
    replaceState(original);
  }
});

test("a saved 3/6 target moves to the 4/3 90-day target", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.setup.startDate = "2027-01-01";
    next.setup.examDate = "2027-03-06";
    next.setup.registrationDeadline = "2027-03-01";
    next.setup.planDates20261220 = true;
    next.setup.planDates20270101 = true;
    delete next.setup.planDates20270403;
    replaceState(next);
    assert.equal(getState().setup.examDate, "2027-04-03");
    assert.equal(getState().setup.registrationDeadline, "2027-03-29");
    assert.equal(getState().setup.planDates20270403, true);
  } finally {
    replaceState(original);
  }
});

test("a saved Jan 1 start moves to Dec 31 so Jan 1 is Day 2", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.setup.startDate = "2027-01-01";
    next.setup.planDates20261220 = true;
    next.setup.planDates20270101 = true;
    next.setup.planDates20270403 = true;
    delete next.setup.planStart20261231;
    replaceState(next);
    assert.equal(getState().setup.startDate, "2026-12-31");
    assert.equal(getState().setup.planStart20261231, true);
  } finally {
    replaceState(original);
  }
});

test("old 12/15, 12/18 and 2/13, 2/17 saved windows migrate without clearing placement", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const cases = [
      { start: "2026-12-15", exam: "2027-02-13", deadline: "2027-02-08" },
      { start: "2026-12-18", exam: "2027-02-17", deadline: "2027-02-12" }
    ];
    for (const old of cases) {
      const next = JSON.parse(JSON.stringify(original));
      next.setup.startDate = old.start;
      next.setup.examDate = old.exam;
      next.setup.registrationDeadline = old.deadline;
      delete next.setup.planDates20261220;
      next.completedTasks = { "d01-2": { completedAt: "2026-12-15T08:00:00.000Z", coins: 8 } };
      replaceState(next);
      assert.equal(getState().setup.startDate, "2026-12-20");
      assert.equal(getState().setup.examDate, "2027-02-19");
      assert.equal(getState().setup.registrationDeadline, "2027-02-14");
      assert.ok(getState().completedTasks["d01-2"]);
    }
  } finally {
    replaceState(original);
  }
});

test("a missed day can be made today and the rest of the plan can move back", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.setup.startDate = "2026-12-18";
    next.setup.examDate = "2027-02-17";
    next.setup.registrationDeadline = "2027-02-12";
    next.setup.planDates20261218 = true;
    next.setup.planDates20261220 = true;
    next.completedTasks = {};
    replaceState(next);
    // On 12/22 the learner is on Day 5 but wants to resume from Day 3.
    const result = shiftPlanFromDay(3, { shiftExam: true, dateISO: "2026-12-22" });
    assert.equal(result.ok, true);
    assert.equal(result.shiftDays, 2);
    assert.equal(getState().setup.startDate, "2026-12-20");
    assert.equal(getState().setup.examDate, "2027-02-19");
    assert.equal(getState().setup.registrationDeadline, "2027-02-14");
    assert.equal(diffDays(getState().setup.startDate, "2026-12-22") + 1, 3);
  } finally {
    replaceState(original);
  }
});

test("a 90-day plan can still be shifted from a missed day after day 60", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.setup.startDate = "2027-01-01";
    next.setup.examDate = "2027-04-03";
    next.setup.registrationDeadline = "2027-03-29";
    next.setup.planDates20261220 = true;
    next.setup.planDates20270101 = true;
    next.setup.planDates20270403 = true;
    next.setup.wordBank = "full";
    next.completedTasks = {};
    replaceState(next);
    const result = shiftPlanFromDay(65, { shiftExam: true, dateISO: "2027-03-10" });
    assert.equal(result.ok, true);
    assert.equal(result.shiftDays, 4);
    assert.equal(getState().setup.startDate, "2027-01-05");
    assert.equal(getState().setup.examDate, "2027-04-07");
    assert.equal(getState().setup.registrationDeadline, "2027-04-02");
  } finally {
    replaceState(original);
  }
});

test("the optional booking task does not block Day 1 check-in", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.setup.startDate = "2026-12-20";
    next.setup.examDate = "2027-02-19";
    next.setup.planDates20261220 = true;
    next.checkedIn = [];
    next.completedTasks = {};
    for (const task of getDay(1).tasks.filter((task) => !task.optional)) {
      next.completedTasks[task.id] = { completedAt: "2026-12-20T08:00:00.000Z", coins: task.coins };
    }
    replaceState(next);
    assert.equal(tasksDoneForDay(1).all, true);
    assert.equal(tasksDoneForDay(1).total, 4);
    syncTodayCheckin("2026-12-20");
    assert.equal(getState().checkedIn.includes("2026-12-20"), true);
  } finally {
    replaceState(original);
  }
});

test("target combination is 31.0 and reaches 8.0 overall", () => {
  const sum = Object.values(TARGET_COMBO).reduce((a, b) => a + b, 0);
  assert.equal(sum, TARGET_SUM);
  assert.equal(TARGET_SUM, 31);
  assert.equal(overallBand(sum / 4), 8.0);
});

test("every 8.0 bonus drill points to a concrete scheduled task", () => {
  for (const drill of FOCUS_DRILLS) {
    assert.ok(drill.task, `${drill.id} should have a specific task`);
    assert.ok(drill.task.label && drill.task.note, `${drill.id} should describe the task`);
    const target = TASKS.find((task) => task.type === drill.task.type && task.ref === drill.task.ref);
    assert.ok(target, `${drill.id} target ${drill.task.type}/${drill.task.ref} should be in the plan`);
  }
});


test("the plan puts listening/speaking/reading first and starts the writing block at day 36", () => {
  const writing = TASKS.filter((task) => task.type === "writing");
  const earlyWriting = writing.filter((task) => task.day < 36);
  assert.deepEqual(earlyWriting.map((task) => task.ref), ["w1"]);
  assert.ok(writing.filter((task) => task.day >= 36).length >= 20);
  for (const day of PLAN) assert.equal(day.tasks.filter((task) => task.type === "words").length, 1);
});

test("the two word batches form 240 unique words plus 76 writing phrase cards", () => {
  assert.equal(WORDS.length, 240);
  assert.equal(new Set(WORDS.map((item) => item.id)).size, 240);
  assert.equal(new Set(WORDS.map((item) => item.word)).size, 240);
  assert.equal(WRITING_PHRASES.length, 76);
  assert.ok(WORDS.every((item) => item.word && item.cn && item.phrase && item.example && item.exampleCn));
  assert.ok(WRITING_PHRASES.some((item) => item.phrase.includes("It is widely argued")));
  const deck = buildWordDeck({}, 1, "2026-12-31", 1);
  assert.equal(deck.newCards.length, 5);
  assert.equal(deck.reviewCards.length, 0);
  assert.equal(newCardsForDay(1, 1).length, 5);
  assert.equal(newCardsForDay(60, 1).length, 5);
  assert.equal(newCardsForDay(90, 1).length, 0);
});

test("the full 5,125-word bank covers all words across 90 days", () => {
  assert.equal(FULL_WORDS.length, 5125);
  assert.equal(new Set(FULL_WORDS.map((item) => item.id)).size, 5125);
  assert.equal(new Set(FULL_WORDS.map((item) => item.word.toLowerCase())).size, 5125);
  assert.equal(WORD_BANK_SIZES.full, 5125);
  assert.equal(FULL_WORD_NEW_PER_DAY, 57);
  for (const word of WORDS) assert.ok(FULL_WORDS.some((item) => item.id === word.id), `${word.word} should keep its core id`);
  const total = Array.from({ length: 90 }, (_, i) => newCardsForDay(i + 1, 1, "full")).flat().filter((card) => card.kind === "word").length;
  assert.equal(total, 5125);
  assert.equal(newCardsForDay(1, 1, "full").length, 58);
  assert.equal(newCardsForDay(1, 1, "full")[0].word, WORDS[0].word);
  assert.equal(buildWordDeck({}, 1, "2027-01-01", 1, "full").newCards.length, 58);
  assert.equal(newCardsForDay(90, 1, "full").filter((card) => card.kind === "word").length, 52);
  assert.equal(getState().setup.wordBank, "full");
});

test("word review intervals grow after known answers and reset after a miss", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.wordProgress = {};
    replaceState(next);
    recordWordReview("w001", true, "2026-12-31");
    assert.equal(getState().wordProgress.w001.dueDate, "2027-01-01");
    recordWordReview("w001", true, "2027-01-01");
    assert.equal(getState().wordProgress.w001.dueDate, "2027-01-04");
    recordWordReview("w001", false, "2027-01-04");
    assert.equal(getState().wordProgress.w001.streak, 0);
    assert.equal(getState().wordProgress.w001.dueDate, "2027-01-05");
  } finally {
    replaceState(original);
  }
});

test("old saved task IDs are remapped and past daily-word tasks are filled", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const old = JSON.parse(JSON.stringify(original));
    delete old.setup.planVersion;
    old.setup.startDate = "2026-12-20";
    old.setup.examDate = "2027-02-19";
    old.setup.registrationDeadline = "2027-02-14";
    old.setup.planDates20261220 = true;
    old.setup.wordStartDay = undefined;
    old.completedTasks = {
      "d01-2": { completedAt: "2026-12-20T08:00:00.000Z", coins: 8 },
      "d01-3": { completedAt: "2026-12-20T08:00:00.000Z", coins: 10 },
      "d01-4": { completedAt: "2026-12-20T08:00:00.000Z", coins: 8 },
      "d02-1": { completedAt: "2026-12-21T08:00:00.000Z", coins: 20 },
      "d04-2": { completedAt: "2026-12-23T08:00:00.000Z", coins: 15 }
    };
    old.submissions = { "d04-2": { type: "writing", ref: "w2", draft: "legacy draft" } };
    replaceState(old);
    const next = getState();
    assert.equal(next.setup.planVersion, 2);
    assert.ok(next.setup.wordStartDay >= 12);
    const filledThrough = next.setup.wordStartDay - 1;
    assert.equal(next.completedTasks["d01-2"].coins, 8);
    assert.equal(next.completedTasks["d01-3"].coins, 10);
    assert.equal(next.completedTasks["d01-4"].coins, 8);
    assert.ok(next.completedTasks[TASKS.find((t) => t.ref === "w1").id]);
    assert.ok(next.completedTasks[TASKS.find((t) => t.ref === "w2").id]);
    assert.equal(next.submissions[TASKS.find((t) => t.ref === "w2").id].draft, "legacy draft");
    for (let day = 1; day <= filledThrough; day += 1) {
      const wordTask = TASKS.find((t) => t.day === day && t.type === "words");
      assert.ok(next.completedTasks[wordTask.id], `day ${day} words should be filled`);
    }
  } finally {
    replaceState(original);
  }
});


test("realtime voice settings persist and the API key is removed from exports", () => {
  const original = JSON.parse(JSON.stringify(getState()));
  try {
    const next = JSON.parse(JSON.stringify(original));
    next.settings.realtime = { provider: "qwen", enabled: true, apiKey: "sk-secret", workspaceId: "ws-demo", region: "cn-beijing", model: "qwen3.8-omni-flash-realtime", voice: "Tina" };
    replaceState(next);
    assert.equal(getState().settings.realtime.workspaceId, "ws-demo");
    assert.equal(getState().settings.realtime.region, "cn-beijing");
    setRealtimeSettings({ region: "ap-southeast-1", voice: "Ethan" });
    assert.equal(getState().settings.realtime.region, "ap-southeast-1");
    assert.equal(getState().settings.realtime.voice, "Ethan");
    const exported = exportPayload();
    assert.equal(exported.settings.realtime.apiKey, "");
    assert.equal(exported.settings.realtime.workspaceId, "ws-demo");
  } finally {
    replaceState(original);
  }
});
