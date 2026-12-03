import { readFileSync } from "fs";

function parse() {
  const input = readFileSync("src/day03/input.txt", "utf-8");
  return input
    .split("\n")
    .filter(Boolean)
    .map((l) => [...l]);
}

function solve(part2 = false) {
  const mat = parse();
  const trees = new Set<string>();
  for (let i = 0; i < mat.length; i++) {
    for (let j = 0; j < mat[0].length; j++) {
      if (mat[i][j] === "#") {
        trees.add(JSON.stringify([i, j]));
      }
    }
  }

  let squares = 0;
  for (const t of trees) {
    const coords = JSON.parse(t);
    let step = 1;
    while (step + coords[0] < mat.length && step + coords[1] < mat[0].length) {
      const possibleCorners = [
        [coords[0] + step, coords[1]],
        [coords[0], coords[1] + step],
        [coords[0] + step, coords[1] + step],
      ].map((c) => JSON.stringify(c));
      if (possibleCorners.every((c) => trees.has(c))) squares++;
      step++;
    }
  }
  return squares;
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:", solve(true));
}

part1();
part2();
