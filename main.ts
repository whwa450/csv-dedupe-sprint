// Writes the entered Node program (main.mjs, kept beside this file) to
// /output/entry.txt for the judge. The text is embedded so the entry is
// exactly the program in this repository, byte for byte.
import { mkdirSync, writeFileSync } from 'node:fs';

const entry = `// main.mjs — CSV dedupe in one read, one pass, one write.
// Whole-line compare via a Set: O(1) per row, first occurrence kept.
// No per-row concatenation: rows collect in an array, joined once.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync('/input/' + name, 'utf8').split('\\n');
  if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line
  const seen = new Set();
  const out = lines.slice(0, 1); // header: once, unchanged, never deduped
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i], size = seen.size;
    seen.add(row); // single lookup: size grows only for a new row
    if (seen.size !== size) out.push(row);
  }
  const id = name.slice(0, -3);
  writeFileSync(\`/output/\${id}.out\`, out.length ? out.join('\\n') + '\\n' : '');
}
`;

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', entry);
