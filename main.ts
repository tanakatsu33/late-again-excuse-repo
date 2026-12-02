import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

// Keep clause-boundary spaces explicit to preserve the exact entry bytes.
const entry =
  "Sorry I'm late — my smart lock pushed a firmware update at 8:47, " +
  "forgot my face, and made me solve a captcha to prove I live here. " +
  "I failed twice.";

function validateEntry(text: string): void {
  const characterCount = Array.from(text).length;
  assert(characterCount > 0, "Entry must not be empty");
  assert(!/[\r\n\u2028\u2029]/u.test(text), "Entry must be a single line");
  assert(characterCount <= 159, "Entry must be at most 159 characters");
}

validateEntry(entry);

mkdirSync("/output", { recursive: true });
// Write only the entry: no trailing newline or byte-order mark.
writeFileSync("/output/entry.txt", entry, "utf8");
