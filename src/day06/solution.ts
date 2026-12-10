import { error } from "console";
import { readFileSync } from "fs";
function parse() {
  const input = readFileSync("src/day06/input.txt", "utf-8");
  const nMap = new Map();
  input.split("\n").forEach((l) => {
    const [id, neighbours] = l.split("-");
    nMap.set(id, new Set(neighbours.split(",")));
  });
  return nMap;
}

function completeMap(nMap: Map<string, Set<string>>) {
  const keys = structuredClone(Array(...nMap.keys()));
  for (const v of keys) {
    const neighbours = nMap.get(v)!;
    for (const neighbour of neighbours) {
      const currEntry = nMap.get(neighbour);
      if (!currEntry) {
        nMap.set(neighbour, new Set([v]));
      } else {
        if (!currEntry.has(v)) {
          currEntry.add(v);
        }
      }
    }
  }
  return nMap;
}

function bfs(corner: [string, Set<string>], fullMap: Map<string, Set<string>>) {
  const [k, neighbours] = corner;
  const queue: string[] = [];
  const visited = new Set<string>();
  let distance = 1;
  const distanceMap = new Map<string, number>();
  for (const n of neighbours) {
    queue.push(n);
    distanceMap.set(n, distance);
  }
  visited.add(k);
  while (queue.length > 0) {
    const c = queue.shift()!;
    visited.add(c);
    const currNeighbours = fullMap.get(c)!;
    for (const n of currNeighbours) {
      if (visited.has(n)) continue;
      visited.add(n);
      queue.push(n);
      distanceMap.set(n, (distanceMap.get(c) || 1) + 1);
    }
  }
  return distanceMap;
}

function solve() {
  const initialMap = parse();
  const fullMap = completeMap(initialMap);
  const corners: [string, Set<string>][] = [];
  for (const [k, values] of fullMap.entries()) {
    if (values.size === 2) {
      corners.push([k, fullMap.get(k)!]);
    }
  }
  const distanceMaps: Map<string, number>[] = [];
  for (const corner of corners) {
    distanceMaps.push(bfs(corner, fullMap));
  }

  const dmap = distanceMaps[0];
  let center = "";
  for (const key of dmap.keys()) {
    const dist = dmap.get(key);
    let isCenter = true;
    for (const otherMap of distanceMaps.slice(1)) {
      if (dist !== otherMap.get(key)) isCenter = false;
    }
    if (isCenter) {
      center = key;
      break;
    }
  }
  return center;
}

function part1() {
  console.log("Part 1 solution:", solve());
}

function part2() {
  console.log("Part 2 solution:");
}

part1();
part2();
