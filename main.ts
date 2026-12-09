// A Dog's One-Line Yelp Review — make.fun entry
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output).
// NEVER writes inside the repo directory: the grading sandbox mounts the
// repo read-only, so any write there fails the run.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bella reviews Petco Grooming: Washed, dried, bow on. I smelled like flowers for exactly one puddle. The bow is in the yard now. One star — the puddle gets five.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${ENTRY.length}`,
  );
}

// The gate wants a single line: no newline inside, no surrounding whitespace.
if (ENTRY.includes("\n") || ENTRY !== ENTRY.trim()) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

// Verify after writing: the file must contain exactly the entry.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY + "\n") {
  throw new Error("entry.txt does not match the entry text");
}
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
