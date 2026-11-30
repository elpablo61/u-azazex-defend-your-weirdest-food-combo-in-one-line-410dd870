import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "At 1:12 AM I dip my fries in a vanilla milkshake: the salt makes the sugar louder, the cold stretches the hot, and 14 years has never once proved me wrong.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (bytes < 1 || bytes > 199) {
  throw new Error(`entry must be 1-199 characters, got ${bytes}`);
}
// Gate also refuses whitespace-only text.
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${bytes} chars`);
