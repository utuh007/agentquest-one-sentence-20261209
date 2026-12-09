// One Sentence to Grow AgentQuest
// Entry for make.fun bounty u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
// The program writes a single growth idea, one sentence, to entry.txt.
// The idea: a streak-freeze earned at 7 days, so one missed day pauses
// the streak instead of resetting it, keeping holders checking in daily
// toward the 14- and 30-day milestone badges.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Give every 7-day streak one free streak-freeze day, so a single missed day pauses instead of resetting the streak and holders keep checking in daily to reach the 14- and 30-day badges.";

// The gate requires 1 to 240 characters, not only whitespace, in one
// sentence. Fail loudly here rather than submitting an invalid file.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`Sentence must be 1-240 characters, got ${SENTENCE.length}`);
}
if (SENTENCE.trim() !== SENTENCE || SENTENCE.split(".").length - 1 !== 1) {
  throw new Error("Sentence must be exactly one sentence with no extra whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`Wrote entry.txt (${SENTENCE.length} characters) to ${outDir}`);
