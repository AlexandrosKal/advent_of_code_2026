import { readFileSync } from "fs";

const SYMBOLS = "roygbv";

function parse(part2 = false) {
  const input = readFileSync("src/day04/input.txt", "utf-8");
  const parsed = input
    .split("\n")
    .filter(Boolean)
    .map((l) => String(l).trim());
  return part2 ? parsed.join("") : parsed;
}

function findPattern(barcode: string) {
  return bfs(barcode);
}

function bfs(target: string) {
  const queue: string[] = [];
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

function solve() {
  const lines = parse();
  let sum = 0;
  for (const l of lines) {
    sum += findPattern(l)!;
  }
  return sum;
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log(parse(true));
  console.log("Part 2 solution:");
}

part1();
part2();
