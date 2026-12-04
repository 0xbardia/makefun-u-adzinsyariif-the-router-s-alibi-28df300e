// The Router's Alibi — make.fun entry
// Writes the router's excuse (and nothing else) to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You were one number from the jackpot when I dropped — I checked your ticket, and trust me, you didn't want to know.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE, "utf8");
console.log(`wrote entry.txt: ${LINE}`);
