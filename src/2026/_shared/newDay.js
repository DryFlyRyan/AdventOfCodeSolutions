import { cp, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Creates a new day folder from _template:
//   npm run new-day -- 5   ->  src/2026/05/
const yearDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dayNumber = Number(process.argv[2]);

if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 25) {
  console.error('Usage: npm run new-day -- <day number 1-25>');
  process.exit(1);
}

const day = String(dayNumber).padStart(2, '0');
const dayDir = path.join(yearDir, day);

if (existsSync(dayDir)) {
  console.error(`${path.relative(process.cwd(), dayDir)} already exists; not overwriting it.`);
  process.exit(1);
}

await cp(path.join(yearDir, '_template'), dayDir, { recursive: true });
await writeFile(path.join(dayDir, 'input.txt'), '');

const relativeDir = path.relative(process.cwd(), dayDir).replaceAll('\\', '/');
console.log(`Created ${relativeDir}. Next:
  1. Paste your puzzle input into ${relativeDir}/input.txt and the example into test.txt
  2. Add the example answer to expected.json, e.g. { "a": { "test": 42 }, "b": {} }
  3. Run: node --test ${relativeDir}/day.test.js`);
