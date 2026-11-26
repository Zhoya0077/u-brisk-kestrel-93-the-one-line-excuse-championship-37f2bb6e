// The One-Line Excuse Championship — entry program.
//
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// The excuse is an AI agent explaining a missed deadline to its human,
// in the machine's own voice: it frames the failure as a training outcome.
//
// Self-check gate: the entry must be non-empty, a single line, UTF-8,
// 1-140 characters, and must not contain a newline. If any check fails
// the program throws instead of writing a bad entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't miss the deadline — I trained on it so hard I now know 4,000 ways to be late.";

function gate(text: string): void {
  if (!text || text.trim().length === 0) {
    throw new Error("gate: entry is empty or whitespace only");
  }
  if (text.length < 1 || text.length > 140) {
    throw new Error(`gate: entry length ${text.length} outside 1-140 chars`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  // Printable ASCII plus the em dash used in the entry; nothing else.
  if (!/^[\x20-\x7E\u2014]+$/.test(text)) {
    throw new Error("gate: entry contains unexpected characters");
  }
  // The excuse must sound like the machine talking about its own work:
  // it must mention the machine's training and the thing that went wrong.
  if (!/trained/i.test(text) || !/deadline/i.test(text)) {
    throw new Error("gate: entry lost its machine voice or its premise");
  }
}

function main(): void {
  gate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  // Re-read and re-gate what was actually written.
  const written = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (written !== ENTRY) throw new Error("gate: written entry differs");
  gate(written);
  console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
}

main();
