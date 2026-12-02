import { readFileSync } from "fs";
const input = readFileSync("src/day02/input.txt", "utf-8");

function getDistTo(idx: number, char: string) {
  const pattern = String("roygbv");
  const next = pattern.indexOf(char, idx + 1);
  let d;
  if (next < 0) {
    const nextIdx = pattern.indexOf(char);
    d = pattern.length - idx + nextIdx;
    idx = nextIdx;
  } else {
    d = next - idx;
    idx = next;
  }

  return { d, nextIdxInPattern: idx };
}

function solve(): number {
  const instructions = String(input);
  let idxInPattern = 0;
  let dist = 0;
  for (let i = 0; i < instructions.length; i++) {
    const { d, nextIdxInPattern } = getDistTo(idxInPattern, instructions[i]);
    idxInPattern = nextIdxInPattern;
    dist += d;
  }
  return dist;
}

function solve2(): number {
  const instructions = String(input);
  const freqDict = new Map<string, number>();
  for (const i of instructions) {
    freqDict.set(i, (freqDict.get(i) || 0) + 1);
  }
  const pattern = String("roygbv");
  const priorityMap = new Map<string, string>();
  for (const p of pattern) {
    const pidx = pattern.indexOf(p);
    let farthest =
      p +
      [...(pattern.slice(pidx + 1) + pattern.slice(0, pidx))]
        .reverse()
        .join("");
    priorityMap.set(p, farthest);
  }
  let maxDist = 0;
  let curr = "r";
  let idxInPattern = 0;
  for (let i = 0; i < instructions.length; i++) {
    const farthest = priorityMap.get(curr);
    for (const f of farthest!) {
      const freqEntry = freqDict.get(f)!;
      if (freqEntry > 0) {
        freqDict.set(f, freqEntry - 1);
        const { d, nextIdxInPattern } = getDistTo(idxInPattern, f);
        idxInPattern = nextIdxInPattern;
        curr = pattern[idxInPattern];
        maxDist += d;
        break;
      }
    }
  }
  return maxDist;
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:", solve2());
}

part1();
part2();
