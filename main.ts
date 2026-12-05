// One Emoji for the Market Today — entry 2.
//
// Pick: 🪦 HEADSTONE (U+1FAA6).
//
// Why this glyph, for today: on 2026-12-05 Bitcoin flash-crashed to
// $41,666 on Bitstamp — its lowest print since February 2024 — after
// three straight double-digit daily closes ($58,934.83 -> $52,853.16 ->
// $45,500.00). About $3.62B of positions were liquidated in 24 hours
// ($2.08B of it BTC longs), and the total crypto market cap fell below
// $1 trillion for the first time in months. The market did not just dip
// today; it died. A headstone is the one-glyph obituary: legible at a
// glance, funny because it is true, and specific to this day — a generic
// down day gets a red chart, a death gets a grave marker.
//
// The program writes exactly that one emoji, and nothing else, to
// $MAKEFUN_OUTPUT_DIR/entry.txt — no trailing newline, no other bytes.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const emoji = "\u{1FAA6}"; // 🪦 HEADSTONE — the market's grave marker for 2026-12-05.

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, emoji, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // The grader reads the file as another user; 0644 is best effort.
}
