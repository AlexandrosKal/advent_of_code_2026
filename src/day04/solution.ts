import { readFileSync } from "fs";

function parse(part2 = false) {
  const input = readFileSync("src/day04/input.txt", "utf-8");
  const parsed = input
    .split("\n")
    .filter(Boolean)
    .map((l) => String(l).trim());
  return part2 ? [parsed.join("")] : parsed;
}

function findPattern(barcode: string) {
  return bfs(barcode);
}

function findPattern2(barcode: string) {
  for (let l = 1; l <= barcode.length; l++) {
    const mat: string[] = [];
    let remainder = barcode.length % l;
    let div = Math.floor(barcode.length / l);
    let paddedBarcode;
    if (remainder) {
      paddedBarcode = barcode.padEnd(l * (div + 1), "?");
    } else {
      paddedBarcode = barcode;
    }

    for (let j = 0; j < paddedBarcode.length; j += l) {
      mat.push(paddedBarcode.slice(j, j + l));
    }
    let allEqual = true;
    for (let j = 0; j < mat[0].length; j++) {
      const column = new Set();
      for (let i = 0; i < mat.length; i++) {
        column.add(mat[i][j]);
      }
      if (column.size === 1 || (column.size === 2 && column.has("?"))) continue;
      allEqual = false;
      break;
    }
    if (allEqual) {
      return l;
    }
  }
  return barcode.length;
}

function bfs(target: string) {
  const queue: string[] = [];
  const SYMBOLS = new Set([...target]);
  for (const s of SYMBOLS) {
    queue.push(s);
  }
  while (queue.length > 0) {
    const candidatePattern = queue.shift()!;
    if (candidatePattern.length > target.length) break;
    for (let r = 1; r * candidatePattern.length <= target.length * 2; r++) {
      const repeated = candidatePattern.repeat(r);
      if (isEqual({ original: target, candidate: repeated }))
        return candidatePattern.length;
    }
    for (const s of SYMBOLS) {
      if (
        isEqual({
          original: target.slice(0, candidatePattern.length + 1),
          candidate: candidatePattern + s,
        })
      ) {
        queue.push(candidatePattern + s);
      }
    }
  }
}

function isEqual({
  original,
  candidate,
}: {
  original: string;
  candidate: string;
}) {
  if (original.length > candidate.length) return false;
  for (let i = 0; i < original.length; i++) {
    if (original[i] === "?") continue;
    if (original[i] !== candidate[i]) return false;
  }
  return true;
}

function solve(part2 = false) {
  const lines = parse(part2);
  let sum = 0;
  for (const l of lines) {
    sum += part2 ? findPattern2(l)! : findPattern(l)!;
  }
  return sum;
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:", solve(true));
}

part1();
part2();
