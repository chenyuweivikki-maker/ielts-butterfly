// Daily IELTS vocabulary. 240 single words + writing phrase/sentence cards.
import { WORDS_A } from "./words-a.js";
import { WORDS_B } from "./words-b.js";
import { VOCAB } from "./vocab.js";

export const WORDS = [...WORDS_A, ...WORDS_B];

export const WRITING_SENTENCES = [
  { id: "p001", phrase: "It is widely argued that...", cn: "人们普遍认为……", example: "It is widely argued that university education should be free for all." },
  { id: "p002", phrase: "One of the main reasons is that...", cn: "主要原因之一是……", example: "One of the main reasons is that public transport reduces traffic congestion." },
  { id: "p003", phrase: "This trend can be attributed to...", cn: "这种趋势可以归因于……", example: "This trend can be attributed to the rapid growth of social media." },
  { id: "p004", phrase: "While this may be true in some cases, ...", cn: "虽然这在某些情况下是正确的，但……", example: "While this may be true in some cases, it does not apply to every student." },
  { id: "p005", phrase: "Admittedly, ...; however, ...", cn: "诚然……；然而……", example: "Admittedly, online learning is convenient; however, it can reduce face-to-face interaction." },
  { id: "p006", phrase: "The evidence suggests that...", cn: "证据表明……", example: "The evidence suggests that regular sleep improves academic performance." },
  { id: "p007", phrase: "A growing number of people...", cn: "越来越多的人……", example: "A growing number of people are choosing to work from home." },
  { id: "p008", phrase: "From my perspective, ...", cn: "在我看来，……", example: "From my perspective, governments should invest more in public libraries." },
  { id: "p009", phrase: "It is therefore essential to...", cn: "因此，……至关重要", example: "It is therefore essential to give young people access to mental health support." },
  { id: "p010", phrase: "This is particularly true for...", cn: "这对……尤其如此", example: "This is particularly true for students who live far from their families." },
  { id: "p011", phrase: "Not only does this..., but it also...", cn: "这不仅……，而且……", example: "Not only does this reduce waste, but it also saves money." },
  { id: "p012", phrase: "In conclusion, ...", cn: "总之，……", example: "In conclusion, both governments and individuals have a role to play." }
];

const collocations = VOCAB.flatMap((pack) =>
  pack.items.map((item, index) => ({
    id: `${pack.id}-${index + 1}`,
    phrase: item.phrase,
    cn: item.cn,
    example: item.example
  }))
);

export const WRITING_PHRASES = [
  ...WRITING_SENTENCES.map((item) => ({ ...item, kind: "phrase" })),
  ...collocations.map((item) => ({ ...item, kind: "phrase" }))
];
