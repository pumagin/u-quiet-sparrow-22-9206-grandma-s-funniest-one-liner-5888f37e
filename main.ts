// Grandma's funniest one-liner: a single text, at most 120 characters.
// Revision: a corner-brownie favoritism draft read too familiar, so
// the final line swaps in a fresher confession -- a dead hearing aid
// at bingo, accidental winnings, and the winnings immediately turned
// into pie for the grandchild, sealed with "don't tell Mother."
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 120;

const text =
  "My hearing aid died at bingo, so I nodded at the wrong numbers and won $40. Pie Sunday, my treat. Don't tell Mother.";

function check(line: string): void {
  if (line.trim().length === 0) throw new Error("entry is empty");
  if (line.length > LIMIT) {
    throw new Error(`entry is ${line.length} characters, over ${LIMIT}`);
  }
  if (/[\r\n]/.test(line)) throw new Error("entry must be one line");
}

check(text);

const destination = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, text + "\n", "utf8");
console.log(`${text.length}/${LIMIT} characters -> ${destination}`);
console.log(text);
