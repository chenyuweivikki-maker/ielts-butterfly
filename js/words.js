// Daily word deck. Core mode: 4 new words + 1 writing phrase per day.
// Full mode: 57 new words + 1 writing phrase per day, covering all 5,125 words
// in the 90-day plan (the final day has 52 words).
import { WORDS, WRITING_PHRASES } from "./content/words.js";
import { FULL_WORDS } from "./content/words-full.js";

export const WORD_NEW_PER_DAY = 4;
export const WORD_REVIEW_LIMIT = 10;
export const FULL_WORD_NEW_PER_DAY = 57;
export const FULL_WORD_REVIEW_LIMIT = 60;
export const WORD_BANK_SIZES = { core: WORDS.length, full: FULL_WORDS.length };

const wordCards = WORDS.map((item) => ({ ...item, kind: "word" }));
const coreOrder = new Map(WORDS.map((item, index) => [item.id, index]));
// Keep the 240 enriched core words at the front of the full deck, then the
// broader ECDICT IELTS list in frequency order. This makes Day 1 start with
// high-usefulness core cards instead of words like "in" or "on".
const fullWordCards = [...FULL_WORDS].sort((a, b) => {
  const aCore = coreOrder.has(a.id);
  const bCore = coreOrder.has(b.id);
  if (aCore && bCore) return coreOrder.get(a.id) - coreOrder.get(b.id);
  if (aCore) return -1;
  if (bCore) return 1;
  return 0;
}).map((item) => ({ ...item, kind: "word" }));
const phraseCards = WRITING_PHRASES.map((item) => ({ ...item, kind: "phrase" }));
const ALL_CARDS = [...wordCards, ...phraseCards];
const ALL_FULL_CARDS = [...fullWordCards, ...phraseCards];
const CARD_BY_ID = new Map([...ALL_FULL_CARDS, ...ALL_CARDS].map((card) => [card.id, card]));

export function getWordCard(id) {
  return CARD_BY_ID.get(id) || null;
}

export function newCardsForDay(day, wordStartDay = 1, bank = "core") {
  const full = bank === "full";
  const relative = Math.max(0, Number(day) - Number(wordStartDay || 1));
  const isAfterStart = Number(day) >= Number(wordStartDay || 1);
  if (!isAfterStart) return [];
  const perDay = full ? FULL_WORD_NEW_PER_DAY : WORD_NEW_PER_DAY;
  const pool = full ? fullWordCards : wordCards;
  const wordStart = relative * perDay;
  const words = pool.slice(wordStart, wordStart + perDay);
  const phrase = phraseCards[relative] || null;
  return [...words, ...(phrase ? [phrase] : [])];
}

export function buildWordDeck(progress, day, dateISO, wordStartDay = 1, bank = "core") {
  const full = bank === "full";
  const newCards = newCardsForDay(day, wordStartDay, bank).filter((card) => !progress[card.id]?.seen);
  const newIds = new Set(newCards.map((card) => card.id));
  const pool = full ? ALL_FULL_CARDS : ALL_CARDS;
  const limit = full ? FULL_WORD_REVIEW_LIMIT : WORD_REVIEW_LIMIT;
  const due = pool.filter((card) => {
    const item = progress[card.id];
    return Boolean(item?.seen && item.dueDate && item.dueDate <= dateISO && item.lastDate !== dateISO && !newIds.has(card.id));
  }).sort((a, b) => {
    const dueA = progress[a.id]?.dueDate || "";
    const dueB = progress[b.id]?.dueDate || "";
    return dueA.localeCompare(dueB);
  }).slice(0, limit);
  return { newCards, reviewCards: due, total: newCards.length + due.length, bank: full ? "full" : "core" };
}
