import { runIfMain, type Solve } from '../_shared/inputFormatter.ts';
import { parseButtons, reachableValues, type Button } from './a.ts';

// The screen shows at most four digits.
const MAX_DISPLAY = 9999n;

// A button whose result wouldn't fit on the screen does nothing.
const withDisplayLimit = (push: Button): Button => (value) => {
  const result = push(value);
  return result > MAX_DISPLAY ? value : result;
};

export const solve: Solve = (lines) => {
  const buttons = parseButtons(lines).map(withDisplayLimit);
  const values = reachableValues(buttons);
  return [...values].reduce((sum, value) => sum + value, 0n);
};

runIfMain(import.meta.url, solve);
