// One Emoji for the Market Today — entry 1.
//
// Today, 2026-12-05, the market bled: Bitcoin fell to about $40,833 intraday,
// its lowest print since February 2024, after three straight double-digit
// daily closes down. Roughly $3.62B of leveraged positions were liquidated in
// a day ($2.08B of it Bitcoin longs), the Fear & Greed Index sat at 8 —
// extreme fear — and BTC slipped under $50,000 for the first time since
// August 2024. The sharpest single-glyph read on that day is a bloodbath.
//
// Output contract: exactly one emoji in entry.txt — no words, no newline,
// nothing else.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const emoji = "🩸";
const target = join(outDir, "entry.txt");
writeFileSync(target, emoji, "utf8");
chmodSync(target, 0o644);
