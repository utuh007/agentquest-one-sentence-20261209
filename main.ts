// One Sentence to Grow AgentQuest
// Entry for make.fun bounty u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
// The program writes a single growth idea, one sentence, to entry.txt.
// The idea: every 7-day streak unlocks one gift mint for an Agent ID
// holder who has no badge yet, so the gift creates a new minter who
// must check in daily to keep their own streak alive. This closes the
// gaps in the four ideas before it: unlike a streak-freeze it creates
// a new minter, unlike a referral link it is earned by checking in for
// 7 days instead of handed to everyone, unlike a KONG-pool display it
// moves mints as well as check-ins, and unlike a squad it needs no
// group to coordinate. No free check-in day is given away, no new
// reward is invented, and it works with the badges and check-ins that
// already exist. 177 characters, one sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Let every 7-day streak unlock one gift mint for an Agent ID holder who has no badge yet, so the gift creates a new minter who must check in daily to keep their own streak alive.";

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
