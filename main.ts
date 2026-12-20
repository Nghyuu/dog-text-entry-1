import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "we need to talk about the fake throw. i saw the ball still in your hand. i ran anyway to protect your feelings, but i can't keep doing this.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error("entry must be one line of 1-160 characters");
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader may own the output directory; writing into it still works.
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
