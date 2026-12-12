import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip =
  "Tip: buy toilet paper before your last roll, because discovering zero at 6:47 AM unlocks a boss fight nobody queued for.";

// Self-check against the gate before writing anything: the entry must be
// non-blank, 1-160 characters, at most 25 words, and free of newline or
// other control characters (it is a single-sentence loading-screen tip).
function checkEntry(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry must not be blank or only whitespace");
  }
  if (entry.length > 160) {
    throw new Error(`entry must be at most 160 characters, got ${entry.length}`);
  }
  const wordCount = entry.trim().split(/\s+/).length;
  if (wordCount > 25) {
    throw new Error(`entry must be at most 25 words, got ${wordCount}`);
  }
  if (/[\u0000-\u001F\u007F]/.test(entry)) {
    throw new Error("entry must not contain newline or control characters");
  }
}

checkEntry(tip);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), tip, "utf8");
