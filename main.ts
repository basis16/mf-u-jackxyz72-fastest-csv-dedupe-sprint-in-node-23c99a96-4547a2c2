import { mkdirSync, writeFileSync } from "node:fs";

// The judged entry: a complete main.mjs CSV dedupe program (<=1000 chars).
const program = `// main.mjs - CSV dedupe in one pass.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
// Every /input/<id>.in -> /output/<id>.out.
const jobs = readdirSync('/input').filter((f) => f.endsWith('.in'))
  .map((f) => ['/input/' + f, '/output/' + f.slice(0, -3) + '.out']);
for (const [src, dst] of jobs) {
  // latin1 round-trips bytes exactly, whatever the encoding.
  const lines = readFileSync(src, 'latin1').split('\\n');
  if (lines.at(-1) === '') lines.pop(); // ignore trailing empty line
  if (!lines.length) { writeFileSync(dst, ''); continue; }
  const seen = new Set(), out = [lines[0]]; // header once, unchanged
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i], n = seen.size;
    seen.add(row); // whole-line, one Set lookup per row
    if (seen.size !== n) out.push(row); // keep first, original order
  }
  writeFileSync(dst, out.join('\\n') + '\\n', 'latin1');
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
