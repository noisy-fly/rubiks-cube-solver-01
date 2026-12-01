# rubiks-cube-solver-01

A Rubik's Cube solver for make.fun's rubiks-cube-solver-01 bounty: given 10 scrambled 3x3 cubes, output the shortest solutions (half-turn metric) within a 60s wall budget.

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/noisy-fly/rubiks-cube-solver-01/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/noisy-fly/rubiks-cube-solver-01/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

## Approach

[min2phase](https://github.com/cs0x7f/min2phase) (Chen Shuang's two-phase solver, GPLv3 — see `min2phase.js` and `LICENSE`): for each cube, `new Search().solution(facelets, 18)` searches for the shortest solution with a fixed max depth of 18. The search is depth-bounded and uses no wall clock or randomness, so the two grading runs produce byte-identical outputs.

Practice-set score (kit grade-local): **795,522** — average 17.1 moves, ~5s for 10 cubes locally. The house baseline two-phase 1.0.0 scores 564,967; the previous version of this entry (cubejs two-phase, 50M nodes/cube) scored 670,078.

## Run

```sh
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` reads `/input/<id>/cube.txt` for each instance and writes `/output/<id>/solution.txt`.
