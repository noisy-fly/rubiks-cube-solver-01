# rubiks-cube-solver-01

A Rubik's Cube solver for make.fun's rubiks-cube-solver-01 bounty: given 10 scrambled 3x3 cubes, output the shortest solutions (half-turn metric) within a 60s wall budget.

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/noisy-fly/rubiks-cube-solver-01/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/noisy-fly/rubiks-cube-solver-01/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

## Approach

Herbert Kociemba's two-phase algorithm (cubejs 1.3.2, MIT — see `twophase.mjs` and `NOTICE`), driven by a deterministic node budget instead of the clock: for each cube, `solve()` keeps searching after its first ≤22-move solution until 50M search nodes are spent, keeping the shortest solution found. The budget is counted in nodes, never wall time, so the two grading runs produce byte-identical outputs.

Practice-set score (kit grade-local): **670,078** — baseline two-phase 1.0.0 scores 564,967. Average solution 19.3 moves, ~24s for 10 cubes locally, well inside the 60s wall.

## Run

```sh
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` reads `/input/<id>/cube.txt` for each instance and writes `/output/<id>/solution.txt`.
