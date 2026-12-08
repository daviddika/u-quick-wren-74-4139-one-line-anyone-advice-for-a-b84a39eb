// SPDX-License-Identifier: MIT
// One Line, Anyone: Advice for a Fresh Start
// make.fun bounty u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb
// Writes one sentence of advice for someone starting over to entry.txt.
// Deterministic: no network, no randomness, no date or time dependence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Give yourself one kind hour today to begin again, without judging the mess behind you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-validate the competition gate: UTF-8 text, 1-120 characters, not only whitespace.
function validate(text: string): void {
  if (text.length < 1 || text.length > 120 || text.trim().length === 0) {
    throw new Error("entry fails the 1-120 character gate");
  }
}

validate(ENTRY);

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
