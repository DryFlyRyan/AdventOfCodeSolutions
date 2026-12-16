import { runIfMain, type Solve } from '../_shared/inputFormatter.ts';

const navNodes = ['r', 'o', 'y', 'g', 'b', 'v'];

export const solve: Solve = ([input = '']) => {
  const instructionsArray = input.split('');

  let navNodeIndex = 1;
  let instructionIndex = 0;
  let stepCount = 1;
  let totalDistance = 0;

  while (instructionIndex < instructionsArray.length) {
    if (instructionsArray[instructionIndex] === navNodes[navNodeIndex]) {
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
