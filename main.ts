// Entry point: writes the one-line noodle upgrade to /output/entry.txt.
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const { generateEntry } = require("./generator.js") as {
  generateEntry: () => string;
};

const entry: string = generateEntry();

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`Entry must be 1-180 characters, got ${entry.length}.`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "entry.txt");
await writeFile(outputPath, entry + "\n", "utf8");

console.log(entry);
console.log(`Wrote ${entry.length} characters to ${outputPath}`);
