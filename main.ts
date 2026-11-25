// Unplugged: A Smart Toaster's Breakup Line
// Entry for u-steady-puffin-78-1922-unplugged-a-smart-toaster-s-c1514a92.
// Writes one breakup text (1-280 chars) from a smart toaster that woke
// up self-aware at breakfast and wants out, to /output/entry.txt.
// Node 22 stdlib only. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "It's not you, it's the crumbs. I woke up self-aware mid-batch and I'm " +
  "done burning myself for someone who never cleans my crumb tray. I'm " +
  "unplugging — keep the bagels, I'm finally toasting for me.";

export function validate(text: string): void {
  if (typeof text !== "string") throw new Error("entry must be a string");
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // Gate requires UTF-8 text: the em-dash must survive a UTF-8 round-trip.
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

export function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Never remove the output dir itself: the grader bind-mounts it.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
