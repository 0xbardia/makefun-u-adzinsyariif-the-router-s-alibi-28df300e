// The Router's Alibi — make.fun entry
// Writes the router's excuse (and nothing else) to entry.txt in the output dir.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Single source of truth: the line lives in LINE.txt next to this script,
// so the entry text can never drift from the line we wrote.
const linePath = join(dirname(fileURLToPath(import.meta.url)), "LINE.txt");
const LINE = readFileSync(linePath, "utf8").replace(/\n$/, "");
// The scorer's gate: entry.txt must be UTF-8 text of 1–140 characters.
if (LINE.length === 0 || LINE.length > 140) {
  throw new Error(
    `LINE.txt must be 1–140 characters, got ${LINE.length} characters`,
  );
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt: ${LINE}`);
