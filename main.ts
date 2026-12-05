// Entry 4 — "One Emoji for the Market Today".
//
// The market today, in a single glyph: the wipeout. Dec 5 saw BTC slide
// from ~$59k to a ~$40.8k low, with $3.6B+ of leveraged positions
// liquidated and roughly half a million traders wiped out in a day.
// One roll of paper says it: everything got wiped.
//
// The program writes exactly that one emoji to entry.txt and nothing else.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir === undefined || outDir === "") {
  throw new Error("MAKEFUN_OUTPUT_DIR must be set");
}

const entry = "🧻";

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, entry, { encoding: "utf8" });
try {
  chmodSync(target, 0o644);
} catch {
  // chmod is best-effort; the entry file is already written.
}
