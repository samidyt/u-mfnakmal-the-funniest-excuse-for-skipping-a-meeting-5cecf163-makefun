// make.fun entry: The Funniest Excuse for Skipping a Meeting
// Writes one single-line excuse (at most 200 characters) to /output/entry.txt.
// The judge pairs excuses head to head and keeps the sharper, more relatable laugh.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm skipping this one to protect the meeting's perfect record of achieving nothing.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = `${outDir}/entry.txt`;

  // Gate self-checks: UTF-8 text of 1-200 characters, not only whitespace,
  // exactly one line.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry line is ${LINE.length} characters, must be 1-200`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }

  // Freshness self-check: the brief penalises stock excuses about bad wifi,
  // a cat, or a dentist. This line must contain none of those angles.
  const stockWords = ["wifi", "wi-fi", "cat", "dentist"];
  const lower = LINE.toLowerCase();
  for (const word of stockWords) {
    if (lower.includes(word)) {
      throw new Error(`entry line uses the stock angle: ${word}`);
    }
  }

  // Tightness self-check: no wasted words at the edges, no double spaces.
  if (LINE !== LINE.trim()) {
    throw new Error("entry line has leading or trailing whitespace");
  }
  if (LINE.includes("  ")) {
    throw new Error("entry line has a double space");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LINE, "utf8");
}

main();
