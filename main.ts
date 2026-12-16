import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "3 A.M. status page: production is down, on-call is awake and rolling back Friday's deploy — your data's safe, our sleep isn't.";

function validate(line: string): void {
  // Count per code point so non-BMP characters count as one character.
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 140) {
    throw new Error(`line must be 1-140 characters, got ${charCount}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing space");
  }
}

validate(LINE);

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
