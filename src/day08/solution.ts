import { readFileSync } from "fs";
function parse() {
  const input = readFileSync("src/day08/input.txt", "utf-8");
  const lines = input.split("\n").filter(Boolean);
  const seed = lines[0].split(":")[1].trim();
  const start = lines[1].split(":")[1].trim();
  const length = lines[2].split(":")[1].trim();
  return { seed, start: Number(start), length: Number(length) };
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

function findPassword({
  seed,
  start,
  length,
}: {
  seed: string;
  start: number;
  length: number;
}) {
  let password = [];
  start = start + 100000000000000;
  for (let i = 0; i < length; i++) {
    password.push(findChar(seed, start + i));
  }
  return password.join("");
}

function findChar(seed: string, index: number) {
  const seedLen = seed.length;
  while (index > seedLen) {
    const step = Math.ceil((Math.sqrt(1 + 8 * (index - seedLen)) - 1) / 2);
    const prevLength = seedLen + (step * (step - 1)) / 2;
    const offset = index - prevLength - 1;
    index = 2 * step - 1 - offset;
  }
  return seed[index - 1];
}

function extract(expanded: string, start: number, length: number) {
  return expanded.slice(start - 1, start - 1 + length);
}

function solve() {
  const params = parse();
  const expanded = expand(params);
  return extract(expanded, params.start, params.length);
}

function solve2() {
  const params = parse();
  return findPassword(params);
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:", solve2());
}

part1();
part2();
