import * as fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Reads a day's input file as an array of lines.
// The name is the file name, with or without .txt: 'input' -> input.txt, 'test3' -> test3.txt
export const readLines = async (dir, fileName = 'input') => {
  const file = path.extname(fileName) ? fileName : `${fileName}.txt`;

  const input = await fs.readFile(path.resolve(dir, file), 'utf-8');
  return input.trim().split(/\r?\n/);
};

// Reads from the folder of the script Node was started with, e.g. .../src/2026/01/a.js
export default async (fileName = 'input') => readLines(path.dirname(process.argv[1]), fileName);

// Solves and prints the answer only when the solution file is run directly
// (`node src/2026/04/a.js test3`), not when a test imports it.
export const runIfMain = async (moduleUrl, solve) => {
  if (!process.argv[1] || moduleUrl !== pathToFileURL(process.argv[1]).href) return;

  const lines = await readLines(path.dirname(process.argv[1]), process.argv[2]);
  // String() so BigInt answers print as plain numbers (4268, not 4268n).
  console.log(String(solve(lines)));
};
