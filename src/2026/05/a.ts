import { runIfMain, type Solve } from '../_shared/inputFormatter.ts';

// Turns one button's label (the text inside [...]) into a function from the
// displayed value to the new value. Values are BigInts so large results stay exact.
export type Button = (value: bigint) => bigint;

const toButton = (label: string): Button => {
  if (label === 'oct') return (value) => BigInt(value.toString(8));

  // Dropping the last digit of a one-digit value leaves 0, which is what the screen shows.
  if (label === 'bksp') return (value) => value / 10n;

  if (label.startsWith('*')) {
    const factor = BigInt(label.slice(1));
    return (value) => value * factor;
  }

  if (label.startsWith('/')) {
    const divisor = BigInt(label.slice(1));
    return (value) => value / divisor;
  }

  if (label.includes('->')) {
    const [from, to] = label.split('->');
    return (value) => BigInt(value.toString().replaceAll(from, to));
  }

  // A plain number is appended, replacing a displayed 0.
  return (value) => (value === 0n ? BigInt(label) : BigInt(`${value}${label}`));
};

export const parseButtons = (lines: string[]): Button[] => [...lines.join(' ').matchAll(/\[([^\]]+)\]/g)]
  .map(([, label = '']) => toButton(label));

// Every value reachable from 0 in at most `presses` button presses
// (any number of presses when `presses` is Infinity).
// Only values not seen before are pressed from again: a value reached earlier
// was already expanded with at least as many presses left. That's also what
// makes the search stop once no button produces anything new.
export const reachableValues = (buttons: Button[], presses = Infinity): Set<bigint> => {
  const seen = new Set<bigint>([0n]);
  let frontier = [0n];

  for (let press = 0; press < presses && frontier.length; press++) {
    const next: bigint[] = [];
    frontier.forEach((value) => {
      buttons.forEach((push) => {
        const result = push(value);
        if (!seen.has(result)) {
          seen.add(result);
          next.push(result);
        }
      });
    });
    frontier = next;
  }

  return seen;
};

export const solve: Solve = (lines) => {
  const values = reachableValues(parseButtons(lines), 3);
  return [...values].reduce((sum, value) => sum + value, 0n);
};

runIfMain(import.meta.url, solve);
