import inputFormatter from '../_shared/inputFormatter.js';

const navNodes = ['r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v'];

(async () => {
  const [input] = await inputFormatter(process.argv[2]);
  const instructionsArray = input.split('');

  let finished = false;
  let startWaypoint = true;
  let navNodeIndex = 0;
  let instructionIndex = 0;
  let stepCount = 0;
  let totalDistance = 0;

  const newInstructions = [];

  const findNextInstructionIndex = (workingNavArray) => {
    for (let i = 5; i >= 0; i--) {
      const navIndex = instructionsArray.indexOf(workingNavArray[i]);
      if (navIndex >= 0) {
        return instructionsArray.splice(navIndex, 1);
      }
    }
  };

  const buildNewInstructions = () => {
    if (!instructionsArray.length) {
      return;
    }

    let currentNavIndex = 0;

    if (newInstructions.length) {
      currentNavIndex = navNodes.indexOf(newInstructions[newInstructions.length - 1]);
    }

    const workingNavArray = [...navNodes].slice(currentNavIndex + 1);
    const nextInstruction = findNextInstructionIndex(workingNavArray);
    newInstructions.push(nextInstruction[0]);
    buildNewInstructions();
  };

  buildNewInstructions();

  while (!finished) {
    if (startWaypoint) {
      stepCount++;
      navNodeIndex++;
      startWaypoint = false;
    }

    if (instructionIndex > newInstructions.length - 1) {
      finished = true;
      break;
    }

    if (newInstructions[instructionIndex] === navNodes[navNodeIndex]) {
      instructionIndex++;
      totalDistance += stepCount;
      stepCount = 0;
    }

    stepCount++;
    navNodeIndex = navNodeIndex + 1 <= navNodes.length - 1 ? navNodeIndex + 1 : 0;
  }

  console.log(totalDistance);
})();
