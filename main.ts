import { mkdirSync, writeFileSync } from "node:fs";

// Worst Fix Ever: Funniest Commit Message
// One line of commit message for a bug fix that made everything worse.
// Winner picked by internal scoring (134/150) and a CrowLLM panel
// (partial, 5/9 usable verdicts): mean 85.0, ahead of the other finalists.
const ENTRY =
  "fix: off-by-one corrected, now off by one in the other direction";

// The gate requires /output/entry.txt to be UTF-8 text of 1 to 100
// characters, not only whitespace. Refuse to write a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 100 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-100 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
