import { readFileSync } from "fs";

function parse() {
  const input = readFileSync("src/day10/input.txt", "utf-8");
  const lines = input.trim().split("\n");
  const grids: string[][][] = [];
  let grid: string[][] = [];
  lines.push("");
  for (const l of lines) {
    if (l.length) {
      grid.push(l.split(""));
    } else {
      grids.push(grid);
      grid = [];
    }
  }
  return grids;
}

const directions = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

function shortestPath([rx, ry]: [number, number], grid: string[][]) {
  const queue: [number, number, number][] = [[rx, ry, 0]];
  const visited = new Set<string>();
  let qIdx = 0;
  while (qIdx < queue.length) {
    const [nx, ny, dist] = queue[qIdx++];
    const key = `${nx}-${ny}`;
    if (visited.has(key)) continue;
    visited.add(key);
    for (const [dx, dy] of directions) {
      if (grid[nx + dx][ny + dy] === "#") continue;
      if (grid[nx + dx][ny + dy] === "S") return dist + 1;
      queue.push([nx + dx, ny + dy, dist + 1]);
    }
  }
  throw new Error("No Shelter in grid");
}

function getRobots(grid: string[][]) {
  const robots: [number, number][] = [];
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      if (grid[i][j] === "@") robots.push([i, j]);
    }
  }
  return robots;
}

function solve() {
  const grids = parse();
  let product = 1;
  for (const grid of grids) {
    let sum = 0;
    const robots = getRobots(grid);
    for (const r of robots) {
      const c = shortestPath(r, grid);
      sum += c;
    }
    product *= sum;
  }
  return product;
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:");
}

part1();
part2();
