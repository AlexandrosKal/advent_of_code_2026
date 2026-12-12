import { readFileSync } from "fs";

type InstructionMap = Map<
  string,
  { coords?: number[]; deps?: string[]; diff?: number[] }
>;

function parse() {
  const input = readFileSync("src/day07/input.txt", "utf-8");
  const lines = input.split("\n");
  const instructions: InstructionMap = new Map();
  for (const l of lines) {
    const tokens = l.split(" ");
    const id = tokens[0];
    let coords, deps, diff;
    switch (tokens[2]) {
      case "at":
        coords = tokens[3].split(",").map(Number);
        break;
      case "between":
        deps = [tokens[3], tokens[5]];
        break;
      default:
        diff = tokens[2].split(",").map(Number);
        deps = [tokens[4]];
    }
    instructions.set(id, { coords, deps, diff });
  }
  return instructions;
}

function solve() {
  const parsedInstructions = parse();
  return findShovel("SHOVEL", parsedInstructions);
}

function findShovel(source: string, parsedInstructions: InstructionMap) {
  const stack = [source];
  while (stack.length) {
    const currId = stack[stack.length - 1];
    const currInst = parsedInstructions.get(currId)!;
    if (currInst.coords) {
      stack.pop();
      continue;
    } else {
      currInst.coords = handleDeps(currId, parsedInstructions, stack);
      if (currInst.coords) stack.pop();
    }
  }
  return parsedInstructions.get(source)?.coords;
}

function handleDeps(
  currId: string,
  parsedInstructions: InstructionMap,
  stack: string[],
) {
  const deps = parsedInstructions.get(currId)?.deps || [];
  const diff = parsedInstructions.get(currId)?.diff;
  const depCoordinates = deps.map(
    (d: string) => parsedInstructions.get(d)?.coords,
  );
  if (depCoordinates.some((dc) => dc === undefined)) {
    depCoordinates.forEach((dc, i) => {
      if (dc === undefined) stack.push(deps[i]);
    });
    return undefined;
  }
  if (depCoordinates.length === 2) {
    const [p1, p2] = depCoordinates as number[][];
    return [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
  }
  if (depCoordinates.length === 1 && diff) {
    const [x, y] = depCoordinates[0]!;
    return [x + diff[0], y + diff[1]];
  }
}

function solve2() {}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:", solve2());
}

part1();
// part2();
