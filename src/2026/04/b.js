import inputFormatter from '../_shared/inputFormatter.js';

// True if repeating a length-p instruction list can produce this barcode.
const periodWorks = (barcode, p) => {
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

const minInstructions = (barcode) => {
  for (let p = 1; p < barcode.length; p++) {
    if (periodWorks(barcode, p)) return p;
  }
  return barcode.length;
};

(async () => {
  // The whole document is one barcode: inputFormatter splits on newlines, so join them back up.
  const lines = await inputFormatter(process.argv[2]);
  console.log(minInstructions(lines.join('')));
})();
