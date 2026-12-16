import { runIfMain, type Solve } from '../_shared/inputFormatter.ts';

export const solve: Solve = (input) => {
  const inventoryCounts = input.reduce<Record<string, number>>((inventoryCount, crateId) => {
    inventoryCount[crateId] = (inventoryCount[crateId] ?? 0) + 1;
    return inventoryCount;
  }, {});

  const inventoryCountArray = Object.entries(inventoryCounts)
    .map(([crateId, count]) => ({ crateId, count }));

  const highCountCrates = inventoryCountArray.sort((a, b) => b.count - a.count).slice(0, 3);
  return highCountCrates.reduce((solution, crate) => {
    if (solution === 0) {
      return parseInt(crate.crateId, 10);
    }

    return solution * parseInt(crate.crateId, 10);
  }, 0);
};

runIfMain(import.meta.url, solve);
