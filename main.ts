import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required to install updates. You have 40 unsaved tabs and a form you were definitely about to submit. Postpone? Cute — we'll ask again during your presentation.";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`Entry must be 1-199 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
}

validateEntry(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, `${line}\n`, "utf8");
console.log(`Wrote ${line.length}-character entry to ${outputPath}:`);
console.log(line);
