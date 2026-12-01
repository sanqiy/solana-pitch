// The Solana One-Liner Open — make.fun bounty entry.
//
// The entry is a single line of copy that pitches Solana to someone who
// has never used the network. This program writes that line to
// /output/entry.txt, where a sealed scorer checks it is 1-200 characters
// of UTF-8 text and an AI judge compares it pairwise against the other
// entries, on-subject first, then concreteness, originality, repeatability
// and plain reading for people outside crypto.
//
// The line itself: the network as the internet's checkout lane — a dollar
// anywhere in the world for less than a cent, in under a second — and an
// invitation to build on it this afternoon. No coin, no price, no return.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch. One line, no trailing newline in the file.
const PITCH =
  "Solana is the internet's checkout lane: send a dollar anywhere in the world for less than a cent, in under a second — and build an app on it this afternoon.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the pitch is one line, so it must hold no newline — a
// pitch that wraps reads as two pitches, and the second one has no setup.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`Pitch must be 1-200 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Pitch must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Pitch must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(PITCH);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PITCH, "utf8");
  console.log(`Wrote ${[...PITCH].length} characters to ${OUTPUT_PATH}`);
}

main();
