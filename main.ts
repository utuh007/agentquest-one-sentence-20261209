// One Sentence to Grow AgentQuest
// Entry for make.fun bounty u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
// The program writes a single growth idea, one sentence, to entry.txt.
// The idea: a personal invite link for every badge holder, so a new
// Agent ID holder minting through it earns both of them one bonus
// check-in day toward their next milestone badge. That is the one idea
// that moves both numbers the judge scores: new badge mints from the
// invited holder, and daily check-ins from both holders chasing the
// next milestone. Chosen over a streak-freeze, a KONG-pool display and
// a squad streak because it is the only one of the four that directly
// creates a new minter, it names a step that can be built soon, and it
// is the shortest of the four at 171 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Give each badge holder a personal invite link, and when a new Agent ID holder mints a badge through it, both earn one bonus check-in day toward their next milestone badge.";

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
