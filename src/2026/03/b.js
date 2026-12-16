import inputFormatter from '../_shared/inputFormatter.js';

(async () => {
  const rawInput = await inputFormatter(process.argv[2]);

  const trees = [];
  const treeSet = new Set();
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

  console.log(countedSquares);
})();
