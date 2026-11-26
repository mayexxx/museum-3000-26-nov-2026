import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const text = "Tangled White Earbuds (c. 2015): Ritual knots believed to have tested the patience of early-21st-century commuters before wireless enlightenment.";
const scriptDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
const outputPath = join(outputDir, "entry.txt");

const characterCount = Array.from(text).length;
if (characterCount < 1 || characterCount > 200 || /[\r\n]/.test(text)) {
  throw new Error("Entry does not satisfy the text gate");
}
const expected = Buffer.from(text + "\n", "utf8");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, expected);
if (!readFileSync(outputPath).equals(expected)) {
  throw new Error("Written entry does not match the expected text");
}
