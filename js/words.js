// Daily word deck: 4 new words + 1 writing phrase/sentence, plus due reviews.
import { WORDS, WRITING_PHRASES } from "./content/words.js";

export const WORD_NEW_PER_DAY = 4;
export const WORD_REVIEW_LIMIT = 10;

const wordCards = WORDS.map((item) => ({ ...item, kind: "word" }));
const phraseCards = WRITING_PHRASES.map((item) => ({ ...item, kind: "phrase" }));
const ALL_CARDS = [...wordCards, ...phraseCards];
const CARD_BY_ID = new Map(ALL_CARDS.map((card) => [card.id, card]));

export function getWordCard(id) {
  return CARD_BY_ID.get(id) || null;
}

export function newCardsForDay(day, wordStartDay = 1) {
  const relative = Math.max(0, Number(day) - Number(wordStartDay || 1));
  const isAfterStart = Number(day) >= Number(wordStartDay || 1);
  if (!isAfterStart) return [];
  const wordStart = relative * WORD_NEW_PER_DAY;
  const words = wordCards.slice(wordStart, wordStart + WORD_NEW_PER_DAY);
  const phrase = phraseCards[relative] || null;
  return [...words, ...(phrase ? [phrase] : [])];
}

export function buildWordDeck(progress, day, dateISO, wordStartDay = 1) {
  const newCards = newCardsForDay(day, wordStartDay).filter((card) => !progress[card.id]?.seen);
  const newIds = new Set(newCards.map((card) => card.id));
  const due = ALL_CARDS.filter((card) => {
    const item = progress[card.id];
    return Boolean(item?.seen && item.dueDate && item.dueDate <= dateISO && item.lastDate !== dateISO && !newIds.has(card.id));
  }).sort((a, b) => {
    const dueA = progress[a.id]?.dueDate || "";
    const dueB = progress[b.id]?.dueDate || "";
    return dueA.localeCompare(dueB);
  }).slice(0, WORD_REVIEW_LIMIT);
  return { newCards, reviewCards: due, total: newCards.length + due.length };
}
