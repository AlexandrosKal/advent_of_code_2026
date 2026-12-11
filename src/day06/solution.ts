import { readFileSync } from "fs";

const COORDS = {
  "1": [47, 30],
  "2": [29, 59],
  "3": [56, 35],
};

function parse() {
  const input = readFileSync("src/day06/input.txt", "utf-8");
  const nMap = new Map<string, Set<string>>();

  input
    .trim()
    .split("\n")
    .forEach((l) => {
      const [id, neighbours] = l.trim().split("-");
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
  const distanceMap = new Map<string, number>();

  distanceMap.set(k, 0);
  visited.add(k);

  for (const n of neighbours) {
    queue.push(n);
    visited.add(n);
    distanceMap.set(n, 1);
  }

  while (queue.length > 0) {
    const c = queue.shift()!;
    const currNeighbours = fullMap.get(c)!;

    for (const n of currNeighbours) {
      if (visited.has(n)) continue;

      visited.add(n);
      queue.push(n);
      distanceMap.set(n, distanceMap.get(c)! + 1);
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

function solve2() {
  const initialMap = parse();
  const fullMap = completeMap(initialMap);
  const corners: [string, Set<string>][] = [];

  for (const [k, values] of fullMap.entries()) {
    if (values.size === 2) {
      corners.push([k, values]);
    }
  }

  const distanceMaps: Map<string, number>[] = [];
  for (const corner of corners) {
    distanceMaps.push(bfs(corner, fullMap));
  }

  const oriented = orientCorners(corners, distanceMaps);
  const cornerDistMaps = new Map<string, Map<string, number>>();
  for (const [i, corner] of corners.entries()) {
    cornerDistMaps.set(corner[0], distanceMaps[i]);
  }
  return findCoords("2", "2026", oriented, fullMap, cornerDistMaps)!.join(",");
}

function orientCorners(
  corners: [string, Set<string>][],
  distanceMaps: Map<string, number>[],
) {
  const topKnown = "2";
  const bottomKnown = "1";
  const leftKnown = "2";
  const rightKnown = "3";

  const topCorners: string[] = [];
  for (const [i, corner] of corners.entries()) {
    const d1 = distanceMaps[i].get(topKnown)!;
    const d2 = distanceMaps[i].get(bottomKnown)!;
    if (d1 < d2) topCorners.push(corner[0]);
  }

  const botCorners: string[] = [];
  for (const [i, corner] of corners.entries()) {
    const d1 = distanceMaps[i].get(topKnown)!;
    const d2 = distanceMaps[i].get(bottomKnown)!;
    if (d1 > d2) botCorners.push(corner[0]);
  }

  const leftCorners: string[] = [];
  for (const [i, corner] of corners.entries()) {
    const d1 = distanceMaps[i].get(leftKnown)!;
    const d2 = distanceMaps[i].get(rightKnown)!;
    if (d1 < d2) leftCorners.push(corner[0]);
  }

  const rightCorners: string[] = [];
  for (const [i, corner] of corners.entries()) {
    const d1 = distanceMaps[i].get(leftKnown)!;
    const d2 = distanceMaps[i].get(rightKnown)!;
    if (d1 > d2) rightCorners.push(corner[0]);
  }

  return [topCorners, botCorners, leftCorners, rightCorners];
}

function findCoords(
  start: string,
  end: string,
  oriented: string[][],
  fullMap: Map<string, Set<string>>,
  distMaps: Map<string, Map<string, number>>,
) {
  const queue: string[] = [start];
  const visited = new Set<string>([start]);
  const coordsMap = new Map<string, number[]>();
  coordsMap.set(start, COORDS[2]);

  while (queue.length > 0) {
    const c = queue.shift()!;
    const currentCoords = coordsMap.get(c)!;
    if (c === end) {
      return currentCoords;
    }
    const currNeighbours = fullMap.get(c)!;
    for (const n of currNeighbours) {
      if (visited.has(n)) continue;
      visited.add(n);
      const coords = calcCoords(currentCoords, c, n, oriented, distMaps)!;
      coordsMap.set(n, coords);
      queue.push(n);
    }
  }
}

function calcCoords(
  startCoords: number[],
  current: string,
  neighbour: string,
  [topCorners, botCorners, leftCorners, rightCorners]: string[][],
  distMaps: Map<string, Map<string, number>>,
) {
  const [x, y] = startCoords;

  const closer = (corners: string[]) => {
    return corners.every((corner) => {
      const dMap = distMaps.get(corner)!;
      return dMap.get(neighbour)! < dMap.get(current)!;
    });
  };

  const farther = (corners: string[]) => {
    return corners.every((corner) => {
      const dMap = distMaps.get(corner)!;
      return dMap.get(neighbour)! > dMap.get(current)!;
    });
  };

  // Moving up
  if (closer(topCorners) && farther(botCorners)) {
    return [x, y + 1];
  }

  // Moving down
  if (closer(botCorners) && farther(topCorners)) {
    return [x, y - 1];
  }

  // Moving left
  if (closer(leftCorners) && farther(rightCorners)) {
    return [x - 1, y];
  }

  // Moving right
  if (closer(rightCorners) && farther(leftCorners)) {
    return [x + 1, y];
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
