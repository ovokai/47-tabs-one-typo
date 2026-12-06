// 47 Tabs, One Typo — make.fun entry (main.ts)
// The program writes a single one-line excuse an AI agent gives for
// opening 47 browser tabs to fix one typo. Pure Node stdlib, no deps.

import {
  chmodSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "output";

// The line: the typo itself is in tab one; the other 46 tabs are a
// full-blown investigation into whether the typo is acting alone.
const ENTRY =
  "The typo was in tab one. The other 46 tabs are my investigation into whether it has friends, funding, or a manifesto.";

mkdirSync(OUT_DIR, { recursive: true });

// Clear only the CONTENTS of the output dir, never the dir itself,
// so a grader-mounted output directory stays intact.
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
