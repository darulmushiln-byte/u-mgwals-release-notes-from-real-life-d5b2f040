import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Release Notes From Real Life — one brutally honest changelog line.
// The line is a fixed string: no randomness, no clock, no network, so
// every run writes byte-identical output.
const LINE =
  "v1.9.3 — Snooze hit 7 times, alarm moved 10 minutes earlier to compensate; user wakes up later anyway. Won't fix.";

// The grader runs with MAKEFUN_BOT_DIR=/bot and MAKEFUN_OUTPUT_DIR=/output;
// locally they point at the repo dir and a chosen out dir. Defaults match
// the grade-time paths.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void botDir;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
