import { runIfMain, type Solve } from '../_shared/inputFormatter.ts';

const navNodes = ['r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v'];

export const solve: Solve = ([input = '']) => {
  const instructionsArray = input.split('');

  let startWaypoint = true;
  let navNodeIndex = 0;
  let instructionIndex = 0;
  let stepCount = 0;
  let totalDistance = 0;

  const newInstructions: string[] = [];

  const findNextInstructionIndex = (workingNavArray: string[]): string[] => {
    for (let i = 5; i >= 0; i--) {
      const navIndex = instructionsArray.indexOf(workingNavArray[i]);
      if (navIndex >= 0) {
        return instructionsArray.splice(navIndex, 1);
      }
    }
    return [];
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

  while (instructionIndex < newInstructions.length) {
    if (startWaypoint) {
      stepCount++;
      navNodeIndex++;
      startWaypoint = false;
    }

    if (newInstructions[instructionIndex] === navNodes[navNodeIndex]) {
      instructionIndex++;
      totalDistance += stepCount;
      stepCount = 0;
    }

    stepCount++;
    navNodeIndex = navNodeIndex + 1 <= navNodes.length - 1 ? navNodeIndex + 1 : 0;
  }

  return totalDistance;
};

runIfMain(import.meta.url, solve);
