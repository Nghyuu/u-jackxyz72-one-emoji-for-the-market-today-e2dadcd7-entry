// One Emoji for the Market Today — entry 3.
//
// December 5, 2026: Bitcoin slid from about $59,600 on Dec 3 to about
// $41,500 on Dec 5, roughly a 30% fall in two days, with $3.6B of
// leveraged positions liquidated and the Fear & Greed index at 8.
// Watching a portfolio dissolve in real time has exactly one face:
// the melting face.
//
// The program writes that one emoji, and nothing else, to entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// U+1FAE0 MELTING FACE — the market, melting.
const emoji = "\u{1FAE0}";

// The entry must be exactly one emoji: one code point, nothing else.
if ([...emoji].length !== 1) {
  throw new Error("entry is not a single emoji");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, emoji, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // The file is already readable; a chmod failure must not fail the run.
}
