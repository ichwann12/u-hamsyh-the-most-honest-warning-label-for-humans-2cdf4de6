// SPDX-License-Identifier: MIT
// Warning-label entry for "The Most Honest Warning Label for Humans".
// The program writes one warning label, a single line of plain text, to
// /output/entry.txt. The label is the whole submission.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LABEL =
  "WARNING: This human will read the instructions only after assembling everything wrong.";

// Normalise to exactly one line: collapse any stray whitespace and trim, so
// the gate's one-line, 1-180 character check can never fail on formatting.
const TEXT = LABEL.replace(/\s+/g, " ").trim();

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  join(scriptDir, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n", "utf8");
