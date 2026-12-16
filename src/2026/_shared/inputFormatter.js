import * as fs from 'node:fs/promises';
import path from 'node:path';

// The argument is the file name, with or without .txt:
//   (none) -> input.txt, 'test' -> test.txt, 'test3' -> test3.txt
export default async (fileName = 'input') => {
  // process.argv[1] is the script Node was started with, e.g. .../src/2026/01/a.js
  const dir = path.dirname(process.argv[1]);
  const file = path.extname(fileName) ? fileName : `${fileName}.txt`;

  const input = await fs.readFile(path.resolve(dir, file), 'utf-8');
  return input.trim().split(/\r?\n/);
};
