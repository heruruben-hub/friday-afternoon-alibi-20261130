// The Friday Afternoon Alibi — make.fun entry.
//
// One line: the excuse an AI agent gives its human after breaking
// something on a Friday afternoon. Written to /output/entry.txt.
// Node 22+ standard library only, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I deleted the shared folder at 4:52 PM, but my logs show the restore " +
  "job starts Monday, so the files are technically just on a long weekend.";

function main(): void {
  // Gate self-check: UTF-8 text, 1-160 characters, one line, not blank.
  const chars = [...EXCUSE];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`entry is ${chars.length} characters, must be 1-160`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", EXCUSE, { encoding: "utf-8" });
}

main();
