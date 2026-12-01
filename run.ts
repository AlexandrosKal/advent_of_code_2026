const day = (Bun.argv[2] ?? "").padStart(2, "0");
const file = `${import.meta.dir}/src/day${day}/solution.ts`;

if (!(await Bun.file(file).exists())) {
  console.error("Usage: bun day <1-12>");
  process.exit(1);
}

await import(file);
