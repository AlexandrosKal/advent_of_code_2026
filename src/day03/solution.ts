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
    squares += findSquares(t, mat, trees, part2);
  }
  return squares;
}

function findSquares(
  source: string,
  mat: string[][],
  trees: Set<string>,
  part2: boolean,
): number {
  const [si, sj] = JSON.parse(source);
  let step = 1;
  let squares = 0;
  while (step < mat.length) {
    const dirs = [
      [0, 1],
      [1, 0],
      [0, -1],
    ];
    const rotDir = [
      [1, 0],
      [0, -1],
      [-1, 0],
    ];
    const rotMax = part2 ? mat.length : 0;
    for (let rot = 0; rot <= rotMax; rot++) {
      let [pi, pj] = [si, sj];
      const corners = [];
      for (let i = 0; i < dirs.length; i++) {
        const [di, dj] = dirs[i];
        const next = [pi + di * step, pj + dj * step];
        const [ri, rj] = rotDir[i];
        next[0] = next[0] + ri * rot;
        next[1] = next[1] + rj * rot;
        corners.push(next);
        [pi, pj] = next;
      }
      if (corners.every((c) => trees.has(JSON.stringify(c)))) squares++;
    }
    step++;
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
