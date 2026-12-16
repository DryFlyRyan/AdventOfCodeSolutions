import { runIfMain, type Solve } from '../_shared/inputFormatter.ts';

// True if repeating a length-p instruction list can produce this barcode.
const periodWorks = (barcode: string, p: number): boolean => {
  const slots = new Array(p).fill('?');

  for (let i = 0; i < barcode.length; i++) {
    const color = barcode[i];

    if (color !== '?') {
      const slot = i % p;
      if (slots[slot] === '?') slots[slot] = color;
      else if (slots[slot] !== color) return false;
    }
  }
  return true;
};

const minInstructions = (barcode: string): number => {
  for (let p = 1; p < barcode.length; p++) {
    if (periodWorks(barcode, p)) return p;
  }
  return barcode.length;
};

// The whole document is one barcode: the input arrives split into lines, so join them back up.
export const solve: Solve = (lines) => minInstructions(lines.join(''));

runIfMain(import.meta.url, solve);
