import { runIfMain } from '../_shared/inputFormatter.js';
import { parseButtons, reachableValues } from './a.js';

// The screen shows at most four digits.
const MAX_DISPLAY = 9999n;

// A button whose result wouldn't fit on the screen does nothing.
const withDisplayLimit = (push) => (value) => {
  const result = push(value);
  return result > MAX_DISPLAY ? value : result;
};

export const solve = (lines) => {
  const buttons = parseButtons(lines).map(withDisplayLimit);
  const values = reachableValues(buttons);
  return [...values].reduce((sum, value) => sum + value, 0n);
};

runIfMain(import.meta.url, solve);
