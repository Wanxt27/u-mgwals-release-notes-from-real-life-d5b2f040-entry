// Release Notes From Real Life — make.fun entry for @iniwanz.
//
// The program carries one original changelog line: the "I'll start
// Monday" habit, shipped every Monday and slipping every Monday.
// Node 22, standard library only; the line is written verbatim to
// /output/entry.txt and checked twice, before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The release note: a version stamp, a shipped habit, a known issue.
const LINE =
  "v1.0.4 — 'I'll start Monday' now ships every Monday; known issue: Monday keeps slipping to next Monday.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 160;

// The gate the bounty seals: one line, 1-160 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them, not as UTF-16 units — the em-dash must count as one.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (!line.startsWith("v")) {
    throw new Error(`${where}: line must read as a versioned release note`);
  }
  if (!line.includes("Monday")) {
    throw new Error(`${where}: line must keep its concrete habit, Monday`);
  }
  if (!line.includes("known issue")) {
    throw new Error(
      `${where}: line must carry the changelog's known-issue marker`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error(`${where}: line must be a single line, no line breaks`);
  }
  if (!line.includes("—")) {
    throw new Error(`${where}: line must turn on its em-dash twist`);
  }
}

checkLine(LINE, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== LINE) {
  throw new Error("written entry does not match the reviewed line");
}

console.log(`wrote ${OUTPUT_PATH} (${[...LINE].length} characters)`);
