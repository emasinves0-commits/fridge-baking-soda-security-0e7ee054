// What Your Smart Fridge Judges You For at 2 AM
// One sentence for the family group chat, written to /output/entry.txt.
//
// The joke is built for the judge's order of criteria: the premise
// (2 AM, fourth opening, family addressed) lands in the first six
// words, then two chat-native turns stack up — the fridge pinning
// his photo in the very chat it is posting to, and the baking soda,
// the one box that has silently witnessed every raid, promoted to
// head of security as the final words.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 180;

const LINE =
  "2 AM, fourth opening, family: I've pinned his photo in this chat " +
  "and promoted the baking soda to head of security.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry line is ${line.length} chars, cap is ${MAX_CHARS}`);
  }
  if (!line.includes("2 AM") || !line.includes("fourth opening")) {
    throw new Error("entry line lost the 2 AM fourth-opening premise");
  }
}

function main(): void {
  // Fail loudly here rather than printing Valid 0 on the server:
  // the gate is 1-180 UTF-8 characters, checked before any write.
  validate(LINE);
  const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
  console.log(LINE);
  console.log(`(${LINE.length}/${MAX_CHARS} chars -> ${outPath})`);
}

main();
