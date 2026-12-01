import { readFileSync } from "fs";

function solve(orderBy: "asc" | "desc" = "asc") {
  const input = readFileSync("src/day01/input.txt", "utf-8");
  const nums: string[] = input.split("\n").filter(Boolean);
  const freqDict = new Map<string, number>();

  for (const n of nums) {
    freqDict.set(n, (freqDict.get(n) || 0) + 1);
  }

  const arr = Array(...freqDict.entries());
  arr.sort((a, b) => {
    return "asc" === orderBy ? a[1] - b[1] : b[1] - a[1];
  });
  let res = 1;
  for (let i = 0; i < 3; i++) {
    res *= Number(arr[i][0]);
  }
  return res;
}

function part1() {
  console.log("Part 1 solution:", solve("desc"));
}

function part2() {
  console.log("Part 2 solution:", solve("asc"));
}

part1();
part2();
