# Advent of Code 2026

My solutions for [Advent of Code 2026](https://adventofcode.com/2026), in TypeScript on [Bun](https://bun.sh).

```
src/
  day01/
    index.ts        part1(input) and part2(input)
    input.txt       your puzzle input (git-ignored)
  ...
  day12/
run.ts            runs one day against input.txt, with timings
```

## Setup

```sh
bun install
```

## Each day

1. Paste your puzzle input into `src/dayNN/input.txt`.
2. Solve `part1` and `part2` in `src/dayNN/index.ts`.

## Commands

| Command | What it does |
| --- | --- |
| `bun day 1` | Run day 1 against your input |
| `bun dev 1` | Same, and run again on every save |
| `bun typecheck` | Type-check everything with `tsc` |

Puzzle inputs are git-ignored, because the Advent of Code author asks people not to share them.
