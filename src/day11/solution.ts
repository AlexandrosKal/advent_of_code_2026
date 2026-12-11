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

function solve2() {
  const commands = parse().reverse();
  type Interval = { min: number; max: number };

  let accIntervals: Interval[] = [{ min: 2026, max: 2026 }];

  const mergeIntervals = (intervals: Interval[]) => {
    intervals.sort((a, b) => a.min - b.min);
    const merged: Interval[] = [];

    for (const interval of intervals) {
      const last = merged[merged.length - 1];

      if (last && interval.min <= last.max + 1) {
        last.max = Math.max(last.max, interval.max);
      } else {
        merged.push(interval);
      }
    }

    return merged;
  };

  for (const command of commands) {
    const prevAccIntervals: Interval[] = [];

    for (const { min, max } of accIntervals) {
      const prevInterval =
        command.op === "+"
          ? { min: min - command.c, max: max - command.c }
          : { min: command.c - max, max: command.c - min };

      if (!command.comp) {
        prevAccIntervals.push(prevInterval);
      } else {
        const bound = Number(command.bound);
        const skippedInterval = { min, max };

        if (command.comp === ">") {
          prevInterval.min = Math.max(prevInterval.min, bound + 1);
          skippedInterval.max = Math.min(skippedInterval.max, bound);
        } else {
          prevInterval.max = Math.min(prevInterval.max, bound - 1);
          skippedInterval.min = Math.max(skippedInterval.min, bound);
        }

        if (prevInterval.min <= prevInterval.max) {
          prevAccIntervals.push(prevInterval);
        }

        if (skippedInterval.min <= skippedInterval.max) {
          prevAccIntervals.push(skippedInterval);
        }
      }
    }

    accIntervals = mergeIntervals(prevAccIntervals);
  }

  return accIntervals.reduce((sum, { min, max }) => sum + max - min + 1, 0);
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:", solve2());
}

part1();
part2();
