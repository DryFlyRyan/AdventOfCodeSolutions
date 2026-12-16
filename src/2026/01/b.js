import inputFormatter from '../_shared/inputFormatter.js';

(async () => {
  const input = await inputFormatter();
  const inventoryCounts = input.reduce((inventoryCount, crateId) => {
    inventoryCount[crateId] ? inventoryCount[crateId]++ : inventoryCount[crateId] = 1;
    return inventoryCount;
  }, {});

  const inventoryCountArray = Object.entries(inventoryCounts)
    .map(([crateId, count]) => ({ crateId, count }));

  const lowCountCrates = inventoryCountArray.sort((a, b) => b.count - a.count).slice(-3);
  console.log(lowCountCrates);
  const puzzleSolution = lowCountCrates.reduce((solution, crate) => {
    if (solution === 0) {
      return parseInt(crate.crateId, 10);
    }

    return solution * parseInt(crate.crateId, 10);
  }, 0);

  console.log(puzzleSolution);
})();
