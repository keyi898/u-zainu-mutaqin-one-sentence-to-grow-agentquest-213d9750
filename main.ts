// One Sentence to Grow AgentQuest
// Writes a single growth idea for AgentQuest to /output/entry.txt.
// Node 22, standard library only, fully deterministic, no network, no model calls.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Make each day's badge a limited edition that only people who checked in the day before can mint, so checking in today becomes the ticket to tomorrow's badge and skipping a day means missing that day's mint.";

// Gate: the entry must be 1-240 characters of non-whitespace UTF-8 text.
// Count in code points (not UTF-16 units) so the guard matches the scorer.
const CHAR_COUNT = [...ENTRY].length;
if (CHAR_COUNT < 1 || CHAR_COUNT > 240 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry length ${CHAR_COUNT} is outside the allowed 1-240 characters.`,
  );
}

const OUT = "/output/entry.txt";
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");

// Read back and verify what was actually written.
const written = readFileSync(OUT, "utf8");
if (written !== ENTRY) {
  throw new Error("Written entry.txt does not match the entry text.");
}
console.log(`Wrote ${CHAR_COUNT} characters to ${OUT}`);
