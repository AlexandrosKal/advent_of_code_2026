import { readFileSync } from "fs";
function parse() {
  const input = readFileSync("src/day08/input.txt", "utf-8");
  const lines = input.split("\n").filter(Boolean);
  const seed = lines[0].split(":")[1].trim();
  const start = Number(lines[1].split(":")[1].trim());
  const length = Number(lines[2].split(":")[1].trim());
  return { seed, start, length };
}

function expand({
  seed,
  start,
  length,
}: {
  seed: string;
  start: number;
  length: number;
}) {
  let i = 0;
  const expanded = [...seed];
  while (
    expanded[start] === undefined ||
    expanded[start + length] === undefined
  ) {
    const s = expanded.slice(i, 2 * i + 1);
    expanded.push(...s.reverse());
    i++;
  }
  return expanded.join("");
}

function extract(expanded: string, start: number, length: number) {
  return expanded.slice(start - 1, start - 1 + length);
}

function solve() {
  const params = parse();
  const expanded = expand(params);
  return extract(expanded, params.start, params.length);
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:");
}

part1();
part2();
