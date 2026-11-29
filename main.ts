// Rubik's Cube solver for make.fun rubiks-cube-solver-01.
// Uses the kit's two-phase solver (twophase.mjs, Kociemba's algorithm as cubejs implements it).
// For each cube, searches for the shortest solution within a node budget (deterministic: counts
// nodes, never the clock), so the two grading runs produce byte-identical outputs.
// Node budget per cube: 50,000,000. Local practice scores: 20M nodes -> 658,015 (~11s),
// 30M -> 662,198 (~15s), 50M -> 670,078 (~24s). All well above the 564,967 baseline.
// 50M is the sweet spot: the gain flattens beyond it (100M -> ~675,600 but ~44s locally,
// too close to the 60s wall). Single-threaded search, so the platform's 1 CPU should run
// it at a similar speed; even 2x slower is ~48s, inside the wall.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const NODES_PER_CUBE = 50_000_000;
const MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES_PER_CUBE });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
