// The Microwave's Best Excuse
// Writes exactly one line to /output/entry.txt: the excuse the microwave
// gives when it stops heating the food but keeps spinning. Deadpan, in the
// microwave's own voice, blaming the plate for the cold dinner.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: one sentence, no setup, no second sentence, no hashtag, no emoji.
// Deadpan beats frantic: the microwave did the spinning, the plate owns the heat.
const LINE =
  "I kept your dinner spinning for three whole minutes, so if it is still cold, take it up with the plate, warming it was never in my job description.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Create the output directory if missing. Never remove the directory itself:
// the grader mounts /output as a volume and removing a mount point fails.
mkdirSync(outDir, { recursive: true });

// Clear any previous contents one entry at a time.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

if (LINE.length > 280) {
  throw new Error(`entry line is ${LINE.length} characters, over the 280 limit`);
}
if (LINE.includes("\n") || LINE.split(/[.!?]\s/).length > 1) {
  throw new Error("entry line must be a single sentence on one line");
}

writeFileSync(outFile, LINE + "\n", "utf8");
console.log(`wrote ${outFile} (${LINE.length} chars)`);
