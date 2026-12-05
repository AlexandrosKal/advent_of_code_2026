import { readFileSync } from "fs";
function parse(part2 = false) {
  const input = readFileSync("src/day05/input.txt", "utf-8");
  return input
    .split(" ")
    .filter(Boolean)
    .map((b) => String(b).replace("[", "").replace("]", ""));
}

function applyCommand(command: string, disp: string) {
  if (command.startsWith("/")) {
    const divisor = Number(command.slice(1, command.length));
    return Math.floor(parseInt(disp) / divisor).toString();
  } else if (command.startsWith("*")) {
    const factor = Number(command.slice(1, command.length));
    return Math.floor(parseInt(disp) * factor).toString();
  } else if (command.includes("->")) {
    const [prev, next] = command.split("->");
    const replaceAll = (disp: string, [prev, next]: string[]) => {
      const arr = [...disp];
      for (let i = 0; i < disp.length; i++) {
        if (arr[i] === prev) arr[i] = next;
      }
      return arr.join("");
    };
    return replaceAll(disp, [prev, next]);
  } else if (command === "oct") {
    return parseInt(disp).toString(8);
  } else if (command === "bksp") {
    if (disp.length === 1) return "0";
    return disp.slice(0, disp.length - 1);
  } else {
    if (disp === "0") {
      return command;
    }
    return disp.concat(command);
  }
}

function solve() {
  const buttons = parse();
  const nums = new Set<number>();
  nums.add(0);
  for (let i = 0; i < buttons.length; i++) {
    for (let j = 0; j < buttons.length; j++) {
      for (let k = 0; k < buttons.length; k++) {
        const oneButton = applyCommand(buttons[i], "0");
        const twoButtons = applyCommand(buttons[j], oneButton);
        const threeButtons = applyCommand(buttons[k], twoButtons);
        [oneButton, twoButtons, threeButtons]
          .map(Number)
          .forEach((x) => nums.add(x));
      }
    }
  }
  return Array.from(nums).reduce((acc, n) => {
    return acc + n;
  }, 0);
}

function solve2() {
  const buttons = parse();
  const reachableNumbers = new Set<number>();
  dfs("0", reachableNumbers, buttons);
  return Array.from(reachableNumbers).reduce((acc, n) => {
    return acc + n;
  }, 0);
}

function dfs(source: string, visited: Set<number>, buttons: string[]) {
  const stack: string[] = [source];
  while (stack.length > 0) {
    const curr = stack.pop();
    if (Number(curr) > 9999) continue;
    if (visited.has(Number(curr))) continue;
    visited.add(Number(curr));
    for (const b of buttons) {
      stack.push(applyCommand(b, curr!));
    }
  }
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:", solve2());
}

part1();
part2();
