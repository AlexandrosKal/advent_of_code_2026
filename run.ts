const day = (Bun.argv[2] ?? "").padStart(2, "0");
const dir = `${import.meta.dir}/src/day${day}`;

if (!(await Bun.file(`${dir}/index.ts`).exists())) {
  console.error("Usage: bun day <1-12>");
  process.exit(1);
}

const { part1, part2 } = await import(`${dir}/index.ts`);
const input = (await Bun.file(`${dir}/input.txt`).text().catch(() => "")).trimEnd();

if (!input) console.warn(`src/day${day}/input.txt is empty: paste your puzzle input there.\n`);

for (const [name, solve] of [["Part 1", part1], ["Part 2", part2]]) {
  const start = performance.now();
  const answer = solve(input);
  console.log(`${name}: ${answer}  (${(performance.now() - start).toFixed(2)} ms)`);
}
