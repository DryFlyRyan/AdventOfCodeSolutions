import { runIfMain, type Solve } from '../_shared/inputFormatter.ts';

export const solve: Solve = (rawInput) => {
  const trees: [number, number][] = [];
  const treeSet = new Set<string>();
  rawInput.forEach((row, y) => {
    row.split('').forEach((cell, x) => {
      if (cell === '#') {
        trees.push([x, y]);
        treeSet.add(`${x},${y}`);
      }
    });
  });

  let countedSquares = 0;

  // Treat every pair of trees (P, Q) as one side of a square, with side vector (dx, dy).
  // Rotating that vector 90° gives (-dy, dx), which fixes the other two corners.
  // Of a square's four side vectors exactly one has dx > 0 and dy >= 0,
  // so keeping only that quadrant counts each square exactly once.
  trees.forEach(([px, py]) => {
    trees.forEach(([qx, qy]) => {
      const dx = qx - px;
      const dy = qy - py;

      if (dx > 0 && dy >= 0
        && treeSet.has(`${qx - dy},${qy + dx}`)
        && treeSet.has(`${px - dy},${py + dx}`)
      ) {
        countedSquares++;
      }
    });
  });

  return countedSquares;
};

runIfMain(import.meta.url, solve);
