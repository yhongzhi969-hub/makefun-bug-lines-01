import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One self-incriminating bug-report subject line (126 chars, gate is 200):
// the reporter pressed exactly the button that did exactly what it said.
const line =
  "BUG: The app erased every photo the second I pressed 'Erase every photo' — requesting a warning label for my own decisions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
