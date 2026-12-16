import { runIfMain, type Solve } from '../_shared/inputFormatter.ts';

export const solve: Solve = (rawInput) => {
  const input = rawInput.map((row) => row.split(''));

  let countedSquares = 0;

  for (let y = 0; y < input.length - 1; y++) {
    for (let x = 0; x < input.length - 1; x++) {
      if (input[y][x] === '#') {
        for (let search = 1; search + y < input.length && search + x < input[0].length; search++) {
          if (
            input[y][x + search] === '#'
            && input[y + search][x] === '#'
            && input[y + search][x + search] === '#'
          ) {
            countedSquares++;
          }
        }
      }
    }
  }
  return countedSquares;
};

runIfMain(import.meta.url, solve);
