// One Sentence to Grow AgentQuest
// Entry for make.fun bounty u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
// The program writes a single growth idea, one sentence, to entry.txt.
// The idea: mint one dated stamp badge for every daily check-in, so
// each check-in is itself a new badge mint and holders return daily to
// complete the full set of stamps. This replaces the gift-mint idea
// (submitted first as a safeguard): a gift mint is worth little
// because badge minting is already free, while a stamp makes every
// check-in a mint, 1:1, with no other person needed, no 7-day wait,
// and no shrinking pool of unbadged holders. It is the shortest of
// the ideas tried, at 157 characters, so it wins an exact tie on
// size. Its known risk is badge inflation, which the set-completion
// framing is meant to answer: each stamp is a dated record of one
// day, not a duplicate milestone badge.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Mint one dated stamp badge for every daily check-in, so each check-in is itself a new badge mint and holders return daily to complete the full set of stamps.";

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
