import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, No Mercy: Roast Your Wi-Fi
// Judge order: (1) roasts my Wi-Fi's betrayal, (2) precise recognisable sting,
// (3) fresh surprise, (4) sharp aloud in one breath, (5) worth repeating.
// Line strategy: 2am vs 9am double-turn — fast for a film when nobody needs it,
// a stranger on the 9am Zoom when it matters. The parallel times carry the rhythm
// aloud, and "pretends we've never met" turns a dropout into social ghosting —
// a fresh, repeatable sting instead of a stock buffering / full-bars gag.
const ENTRY = "At 2am it downloads a film in a minute; at 9am on Zoom it pretends we've never met.";

function assertGate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 180) {
    throw new Error(`entry length ${count} outside gate 1-180`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
}

function main(): void {
  assertGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== ENTRY) {
    throw new Error("round-trip mismatch: written entry differs on read-back");
  }
}

main();
