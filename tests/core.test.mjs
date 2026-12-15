import test from "node:test";
import assert from "node:assert/strict";
import {
  overallBand, listeningBand, readingBand, normalizeAnswer, isAnswerCorrect,
  calcCurrentStreak, calcBestStreak, addDays, diffDays, TARGET_SUM, TARGET_COMBO
} from "../js/core.js";
import { PLAN, TASKS } from "../js/plan.js";
import { DATA } from "../js/content/index.js";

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

test("plan has 60 days and 151 tasks, with 10 mock days", () => {
  assert.equal(PLAN.length, 60);
  assert.equal(TASKS.length, 151);
  assert.equal(PLAN.filter((d) => d.mock).length, 10);
  assert.equal(PLAN.reduce((sum, d) => sum + d.tasks.length, 0), 151);
});

test("every day has tasks and every resource ref validates", () => {
  for (const day of PLAN) {
    assert.ok(day.tasks.length >= 1, `day ${day.day} has no tasks`);
    assert.ok(day.totalMinutes > 0);
    assert.ok(day.totalMinutes <= 110);
  }
  const contentCount = {
    listening: DATA.listening.length, reading: DATA.reading.length, writing: DATA.writing.length,
    speaking: DATA.speaking.length, vocab: DATA.vocab.length, articles: DATA.articles.length,
    mocks: DATA.mocks.length, papers: DATA.papers.length
  };
  assert.deepEqual(contentCount, { listening: 8, reading: 4, writing: 27, speaking: 24, vocab: 8, articles: 11, mocks: 9, papers: 22 });
});

test("full Task 2 days get 40 minutes and normal days stay near an hour", () => {
  const write2 = PLAN.flatMap((d) => d.tasks).filter((t) => t.type === "writing" && (t.mode || "full") === "full" && t.title.includes("Task 2"));
  assert.ok(write2.length >= 10);
  for (const task of write2) assert.ok(task.minutes >= 40, `${task.id} is ${task.minutes}`);
  const normal = PLAN.filter((d) => !d.mock);
  const avg = normal.reduce((sum, d) => sum + d.totalMinutes, 0) / normal.length;
  assert.ok(avg >= 55 && avg <= 65, `normal average is ${avg}`);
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

test("target combination is 29.5 and reaches 7.5 overall", () => {
  const sum = Object.values(TARGET_COMBO).reduce((a, b) => a + b, 0);
  assert.equal(sum, TARGET_SUM);
  assert.equal(overallBand(sum / 4), 7.5);
});
