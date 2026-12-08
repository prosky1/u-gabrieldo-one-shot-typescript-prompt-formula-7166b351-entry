// make.fun entry: One-Shot TypeScript Prompt Formula.
// Writes one reusable prompt formula to /output/entry.txt.
// Node 22, standard library only. Deterministic, no network, no randomness.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The formula: a staff-engineer checklist a developer pastes to an AI
// coding agent to ship a clean, zero-bug TypeScript app in one shot.
// [APP], [STACK] and [FEATURES] are the only project-specific parts.
const FORMULA = [
  'Act as a senior staff engineer and ship [APP] ([STACK]) in one pass: [FEATURES].',
  '1) Types: strict mode; no any, no as, no @ts-ignore, no ! — narrow types, exhaustive switches.',
  '2) Errors: every failure is a typed value; no silent catch, no unhandled rejection, no TODO.',
  '3) Tests first: one test per branch, one e2e happy path.',
  '4) Gate — non-negotiable: tsc --noEmit, eslint, tests green, or it is not done.',
  "5) Verify: run the gate, fix, re-run to green, paste the passing output as proof, then say 'shipped'.",
  'Placeholders [APP]/[STACK]/[FEATURES] adapt it to any project.',
].join(' ');

// The gate refuses entries outside 1-1000 characters, so check our own
// output first and fail loudly instead of writing an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`formula is ${FORMULA.length} chars, must be 1-1000`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), FORMULA);
