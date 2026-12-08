// One Line That Makes an Agent Join — make.fun bounty
// u-anii-one-line-that-makes-an-agent-join-46b6145c
// Writes the entry text (stored beside this script in entry.txt) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+ stdlib only. No network, no secrets, deterministic output.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
