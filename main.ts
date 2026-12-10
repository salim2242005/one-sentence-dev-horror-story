// The One-Sentence Dev Horror Story
// make.fun bounty: u-pad1221-the-one-sentence-dev-horror-story-767a61c9
//
// Writes one horror story for developers, a single sentence of at most
// 200 characters, to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// Runs on Node 22.18+ (TypeScript is stripped natively, no install needed).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Friday night, I deployed to production, and the database backup turned out to be an empty folder from March.";

// Full gate for the competition: 1-200 characters, exactly one sentence,
// no newline, ends with a full stop, and it must name the real dev
// nightmares this story is built on (Friday-night deploy, production,
// a backup that was never really there).
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line with no newline");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
  // Exactly one sentence: no other sentence-ending punctuation anywhere.
  const body = line.slice(0, -1);
  if (/[.!?]/.test(body)) {
    throw new Error("entry must be exactly one sentence");
  }
  // The story must name its nightmares, not just hint at them.
  const required = ["friday", "production", "backup", "empty folder"];
  const lower = line.toLowerCase();
  for (const word of required) {
    if (!lower.includes(word)) {
      throw new Error(`entry must name the nightmare: missing "${word}"`);
    }
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
