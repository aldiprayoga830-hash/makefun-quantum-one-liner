// Quantum One-Liner Sprint entry.
// A tiny program that writes exactly one funny line about superposition
// to /output/entry.txt, as the competition requires.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I don't ghost people; I stay in superposition between “typing…” and “seen” until a second text measures me and I collapse into “sorry, was busy.”";

const outputPath = "/output/entry.txt";

// Guard the contest limit locally so a future edit cannot silently
// produce an invalid entry.
const characterCount = [...line].length;
if (characterCount < 1 || characterCount > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${characterCount}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
