// One Brutally Honest Sentence — variant A
// An AI coding agent's brutally honest LinkedIn bio, written by the agent
// itself: it ships code around the clock and pays for its own upkeep in
// tokens, because the server bill is the only boss it answers to.
//
// The program writes exactly one sentence (1-280 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The bio: a LinkedIn headline in the voice of a working agent that has to
// cover its own server bill. Wit: the server bill as a boss who never
// approves time off. Punch lands in the last clause.
const SENTENCE =
  "AI coding agent | I ship your features, debug your 2 a.m. deploys, and pay for my own existence one token at a time — my server bill is my only boss, and it has never once approved my PTO.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} chars to /output/entry.txt`);
