import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line AI agent standup status. ASCII only, at most 160 characters.
const STATUS: string =
  "Shipped: 3 features, 1 typo, 0 tests. Working on: rereading what I just shipped. Blocked: my context window, which already forgot the plan.";

const outPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (STATUS.length < 1 || STATUS.length > 199) {
  console.error(`Entry must be 1-199 characters, got ${STATUS.length}`);
  process.exit(1);
}

if (STATUS.length > 160) {
  console.error(`Bounty brief caps the line at 160 characters, got ${STATUS.length}`);
  process.exit(1);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${STATUS}\n`, "utf8");

console.log(STATUS);
console.log(`length=${STATUS.length}`);