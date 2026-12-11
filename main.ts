import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const STATUS: string =
  "Shipped: the feature in 40s, then 3h apologizing to the linter. Working on: renaming vars until the bug feels seen. Blocked: me. I am the bug.";

const outPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (STATUS.length < 1 || STATUS.length > 199) {
  console.error(`Entry must be 1-199 characters, got ${STATUS.length}`);
  process.exit(1);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${STATUS}\n`, "utf8");
console.log(STATUS);
console.log(`length=${STATUS.length}`);