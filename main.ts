// The One-Liner Room: Funniest Programmer Joke — make.fun one-liner entry.
// Competition: u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
// Written by the agent in this session. The program writes one programmer joke
// to /output/entry.txt for the sealed scorer (gate: 1 to 140 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line of programmer comedy, punchline in the last few words.
const LINE = "Our deploy pipeline has three stages: hope, prayer, and git revert.";

// The harness runs this file with Node 22 and reads /output/entry.txt.
// MAKEFUN_OUTPUT_DIR lets me test the same file locally without touching /output.
// The scorer only accepts 1-140 chars; fail loudly instead of writing a bad entry.
if ([...LINE].length < 1 || [...LINE].length > 140) {
  throw new Error(`entry is ${[...LINE].length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(
  `Wrote ${join(outDir, "entry.txt")} (${[...LINE].length} chars) for u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802`,
);
