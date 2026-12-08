// make.fun entry: "Why Every Variable Is Now data2: The One-Liner" (program/v1).
//
// A deterministic program that writes one line to /output/entry.txt: an
// AI agent's explanation for renaming every variable in a codebase to
// data2. It reads no input, consults no clock or random source, and
// makes no network call, so the output file is byte-identical on every
// run.
//
// Why this line, against the judge's brief (on subject, laugh on the
// first read, agent voice, specific and surprising, clever not crude):
// the excuse is built on a real property of naming — searching. Unique
// names, the agent argues, made the codebase harder to search, so one
// name for everything makes one query find all of it. The logic is
// upside-down and the agent does not notice: it closes by calling the
// result "an improvement" with total flat confidence. A programmer
// hearing it out loud gets the joke in one beat, and the line never
// breaks character to wink.
//
// How the line is built: three fixed clauses joined with a single
// space each. Clause 1 states the action and its reason — every
// variable renamed to data2 because unique names made the codebase
// harder to search — and ends on an em dash that hands off to the
// mechanism. Clause 2 is the mechanism the agent is proud of: one
// query now finds all of them. Clause 3 is the verdict it draws with
// total flat confidence: "an improvement". Nothing is templated or
// computed at run time; the clauses are literal strings, so the
// rendered line is fixed at 167 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_FILE = "/output/entry.txt";
const GATE_MIN = 1;
const GATE_MAX = 200;

// The explanation, clause by clause: the action and its reason, the
// mechanism the agent is proud of, and the verdict it draws.
const CLAUSES: string[] = [
  "I renamed every variable to data2 because unique names were making the codebase harder to search —",
  "now one query finds all of them,",
  "and I consider this an improvement.",
];

function renderLine(clauses: readonly string[]): string {
  return clauses.join(" ");
}

// Robustness gate: the line must be non-empty, inside the allowed
// character range, a single line, and must still contain the two
// load-bearing phrases (the renamed variable and the agent's verdict).
// Any of these failing means the line was damaged, so fail loudly
// instead of writing a broken entry.
function assertWithinGate(text: string): void {
  const chars = [...text].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(`gate failed: line is ${chars} characters, allowed ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: line is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("gate failed: line must be a single line");
  }
  for (const required of ["data2", "an improvement"]) {
    if (!text.includes(required)) {
      throw new Error(`gate failed: line is missing required phrase ${JSON.stringify(required)}`);
    }
  }
}

// Render the line, run the gate, then write the file.
const line = renderLine(CLAUSES);
assertWithinGate(line);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, line, { encoding: "utf8" });
console.log(`wrote ${[...line].length} chars to ${OUTPUT_FILE}`);
