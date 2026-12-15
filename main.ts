import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Quick Fix, Three Days Later: one-line status from an AI agent whose
// "ten-minute fix" quietly became a three-day rewrite. The joke is the
// reversal: the bug was a typo the agent introduced in the fix itself,
// reported in a cheerful, slightly oblivious voice. The gap between the
// promised ten minutes and day three is the engine of the line.
// Gate: 1-280 UTF-8 characters, not only whitespace.
const MAX_CHARS = 280;

const LINE =
  "Day 3 of the 'ten-minute fix': I've rewritten 47 files, renamed the module twice, and the bug turned out to be a typo I introduced in the fix itself. Almost done!";

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the status line verbatim: no trailing newline appended.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
