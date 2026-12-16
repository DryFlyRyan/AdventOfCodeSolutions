import inputFormatter from "../_shared/inputFormatter.js";

const navNodes = ['r', 'o', 'y', 'g', 'b', 'v'];

(async () => {
  const [input] = await inputFormatter(process.argv[2]);
  const instructionsArray = input.split('');

  let finished = false;
  let navNodeIndex = 1;
  let instructionIndex = 0;
  let stepCount = 1;
  let totalDistance = 0;

  while (!finished) {
    if (instructionIndex > instructionsArray.length - 1) {
      finished = true;
      break;
    }

    
    if (instructionsArray[instructionIndex] === navNodes[navNodeIndex]) {
      instructionIndex++
      totalDistance += stepCount;
      stepCount = 0;
    }
    
    stepCount++
    navNodeIndex = navNodeIndex + 1 <= navNodes.length - 1 ? navNodeIndex + 1 : 0;
  }

  console.log(totalDistance)
})()