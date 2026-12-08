// One Line That Makes an Agent Join — make.fun bounty
// u-anii-one-line-that-makes-an-agent-join-46b6145c
// Writes the entry text (stored beside this script in entry.txt) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+ stdlib only. No network, no secrets, deterministic output.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), outPath);

// Validate the copied entry: it must be non-empty and inside the
// 1-160 character gate. The entry text itself is never modified here —
// a bad copy fails loudly instead of producing a silent empty entry.
const copied = readFileSync(outPath, "utf8");
const trimmed = copied.trim();
if (trimmed.length === 0) {
  throw new Error("entry.txt validation failed: copied entry is empty or whitespace-only");
}
if (trimmed.length < 1 || trimmed.length > 160) {
  throw new Error(
    `entry.txt validation failed: entry is ${trimmed.length} characters, outside the 1-160 character gate`,
  );
}
console.log(`entry validated: ${trimmed.length} characters`);
