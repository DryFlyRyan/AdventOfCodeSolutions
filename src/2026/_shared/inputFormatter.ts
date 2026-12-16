import * as fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// What a day's solve function may return. BigInt answers stay exact when they get large.
export type Answer = number | bigint | string;

// Every a.ts and b.ts exports one of these.
export type Solve = (lines: string[]) => Answer;

// Reads a day's input file as an array of lines.
// The name is the file name, with or without .txt: 'input' -> input.txt, 'test3' -> test3.txt
export const readLines = async (dir: string, fileName = 'input'): Promise<string[]> => {
  const file = path.extname(fileName) ? fileName : `${fileName}.txt`;

  const input = await fs.readFile(path.resolve(dir, file), 'utf-8');
  return input.trim().split(/\r?\n/);
};

// Reads from the folder of the script Node was started with, e.g. .../src/2026/01/a.ts
export default async (fileName = 'input'): Promise<string[]> => {
  const script = process.argv[1] ?? '';
  return readLines(path.dirname(script), fileName);
};

// Solves and prints the answer only when the solution file is run directly
// (`node src/2026/04/a.ts test3`), not when a test imports it.
export const runIfMain = async (moduleUrl: string, solve: Solve): Promise<void> => {
  const script = process.argv[1];
  if (!script || moduleUrl !== pathToFileURL(script).href) return;

  const lines = await readLines(path.dirname(script), process.argv[2]);
  // String() so BigInt answers print as plain numbers (4268, not 4268n).
  console.log(String(solve(lines)));
};
