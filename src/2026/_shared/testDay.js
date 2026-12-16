import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readLines } from './inputFormatter.js';

// Runs a day's a.js and b.js against the answers in its expected.json:
//   { "a": { "test": 16, "test1": 3, "input": 7964 }, "b": { ... } }
// Each key is an input file name (without .txt). Missing files are skipped,
// so answers for the git-ignored input.txt only run where that file exists.
export default async (testFileUrl) => {
  const dir = path.dirname(fileURLToPath(testFileUrl));
  const day = path.basename(dir);
  const year = path.basename(path.dirname(dir));

  // Folders starting with _ (like _template) aren't puzzle days.
  if (day.startsWith('_')) return;

  const expected = JSON.parse(await readFile(path.join(dir, 'expected.json'), 'utf-8'));

  const parts = await Promise.all(Object.entries(expected).map(async ([part, cases]) => {
    const { solve } = await import(pathToFileURL(path.join(dir, `${part}.js`)).href);
    return { part, cases, solve };
  }));

  describe(`${year} day ${day}`, () => {
    parts.forEach(({ part, cases, solve }) => {
      // A part with no answers yet shows up as a reminder instead of silently passing.
      if (!Object.keys(cases).length) {
        test.todo(`part ${part}: add answers to expected.json`);
      }

      Object.entries(cases).forEach(([fileName, answer]) => {
        const exists = existsSync(path.join(dir, `${fileName}.txt`));

        test(`part ${part}: ${fileName} → ${answer}`, { skip: !exists && `no ${fileName}.txt` }, async () => {
          const lines = await readLines(dir, fileName);
          // Compared as strings so BigInt answers match, and huge answers can be
          // written as strings in expected.json.
          assert.equal(String(solve(lines)), String(answer));
        });
      });
    });
  });
};
