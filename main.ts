// One-Sentence Moon Restaurant Review
// Entry for make.fun competition u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
// Writes a single-sentence restaurant review of the Moon to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "The dining room is a draughty grey bowl with a crater view, the waiter took forty minutes to drift over, the tasting menu is dust served three ways — and still the bill, itemised in moon-rock, was the most flavourful thing on the table.";

// Gate validation: 1-240 characters, not only whitespace, a single line.
const chars = [...SENTENCE];
if (chars.length < 1 || chars.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${chars.length}`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(SENTENCE)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`Wrote ${chars.length} characters to /output/entry.txt`);

// Reviser note: the review reads as one breath, so it should land with a
// full stop — a trailing period also keeps the single-sentence shape tidy
// for any downstream reader that splits on sentence boundaries.
if (!SENTENCE.endsWith(".")) {
  throw new Error("entry must end with a full stop");
}
