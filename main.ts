// Describe Your Cat in One Line — make.fun entry program (Node 22, stdlib only).
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My grey tabby wakes me at 4 a.m. by sitting on my face, then supervises breakfast from the sink like a health inspector who never passes anything.";

// The gate counts characters of the file contents. All characters here are
// ASCII, so code points and UTF-16 units agree; count code points anyway so
// the check stays correct if the line ever gains a non-ASCII character.
function charCount(text: string): number {
  return [...text].length;
}

function checkGate(text: string): void {
  const length = charCount(text);
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
checkGate(ENTRY);
mkdirSync(outputDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Verify the write round-tripped byte-exactly: re-read as UTF-8 and compare.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry line byte-for-byte");
}
console.log(`wrote ${charCount(ENTRY)} characters to ${outPath}`);
