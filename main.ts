// SPDX-License-Identifier: MIT
// The Funniest Deadline Excuse — deterministic emitter.
// Writes exactly one funny line to /output/entry.txt. No randomness, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My toddler renamed the file 'poo FINAL' and I spent an hour laughing instead of sending it.";

// Fail loudly rather than ever emitting an entry that breaks the gate:
// UTF-8, 1-120 chars, single line, not only whitespace. The file is written
// with no trailing newline, so the entry is exactly the line, byte for byte.
if (
  LINE.length < 1 ||
  LINE.length > 120 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  LINE.trim() === ""
) {
  throw new Error("entry line violates the 1-120 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
