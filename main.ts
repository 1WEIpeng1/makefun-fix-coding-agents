// make.fun entry: One Sentence That Fixes Coding Agents
// Writes one system-prompt line (<=200 chars) to /output/entry.txt.
// Node 22, no network at run time: the text ships in this file.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Verify every API name against the codebase or its installed library and run the tests that cover your change before declaring done; if either check fails, say exactly what you could not confirm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");

// Read back and require byte equality before exiting.
const back = readFileSync(outPath, "utf8");
if (back !== SENTENCE) {
  throw new Error("entry.txt round-trip mismatch");
}
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`sentence is ${chars} characters, must be 1-200`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("sentence is only whitespace");
}
if (!SENTENCE.endsWith(".")) {
  throw new Error("sentence must end with a period");
}
console.log(`wrote ${chars} chars to ${outPath}`);
