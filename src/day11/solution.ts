import { readFileSync } from "fs";

function parse() {
  const input = readFileSync("src/day11/input.txt", "utf-8");
  const commands = input.trim().split("\n");
  return commands.map(parseCommand);
}

function parseCommand(command: string) {
  const [_, rhs] = command.split("=").map((s) => s.trim());
  let c, op, comp, bound;
  if (rhs.includes(" - ")) {
    c = Number(rhs.split(" - ")[0]);
    op = "-";
  } else if (rhs.includes(" + ")) {
    const temp = rhs.split(" + ")[1];
    c = Number(temp.split(" ")[0]);
    op = "+";
  }
  if (rhs.includes(" > ")) {
    bound = rhs.split(" > ")[1];
    comp = ">";
  } else if (rhs.includes(" < ")) {
    bound = rhs.split(" < ")[1];
    comp = "<";
  }
  return { c, op, comp, bound } as unknown as {
    c: number;
    op: "+" | "-";
    comp: ">" | "<";
    bound: number;
  };
}

function executeCommands(
  commands: {
    c: number;
    op: "+" | "-";
    comp: ">" | "<";
    bound: number;
  }[],
) {
  let acc = 2026;
  const performOp = (op: string, acc: number, c: number) => {
    if (op === "+") {
      acc = acc + c;
    } else {
      acc = c - acc;
    }
    return acc;
  };
  for (const command of commands) {
    if (!command.comp) {
      acc = performOp(command.op, acc, command.c);
    } else {
      if (command.comp === ">") {
        acc = acc > command.bound ? performOp(command.op, acc, command.c) : acc;
      } else {
        acc = acc < command.bound ? performOp(command.op, acc, command.c) : acc;
      }
    }
  }
  return acc;
}

function solve() {
  const commands = parse();
  return executeCommands(commands);
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:");
}

part1();
part2();
