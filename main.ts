// Wallet Payday — one honest line from a wallet the day after payday.
// make.fun bounty entry: writes the line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I survived the $95 electricity bill and your sister's $150 wedding envelope. What finished me was a $58 candle called 'Financial Peace.'";

if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${line.length}.`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(`(${line.length} characters)`);
