import { LISTENING } from "./listening.js";
import { READING } from "./reading.js";
import { WRITING } from "./writing.js";
import { SPEAKING } from "./speaking.js";
import { VOCAB } from "./vocab.js";
import { ARTICLES } from "./articles.js";
import { MOCKS } from "./mocks.js";
import { PAPERS } from "./papers.js";
import { RESOURCES } from "./resources.js";
import { BOOKING } from "./booking.js";

const byId = (items) => Object.fromEntries(items.map((item) => [item.id, item]));

export const DATA = { listening: LISTENING, reading: READING, writing: WRITING, speaking: SPEAKING, vocab: VOCAB, articles: ARTICLES, mocks: MOCKS, papers: PAPERS, resources: RESOURCES, booking: BOOKING };

export const CONTENT = {
  listening: byId(LISTENING),
  reading: byId(READING),
  writing: byId(WRITING),
  speaking: byId(SPEAKING),
  vocab: byId(VOCAB),
  articles: byId(ARTICLES),
  mocks: byId(MOCKS),
  papers: byId(PAPERS),
  resources: RESOURCES,
  booking: byId(BOOKING)
};
