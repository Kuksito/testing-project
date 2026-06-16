export function capitalize(word) {
  let string = new String(word);
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function reverseString(word) {
  return word.split("").reverse().join("");
}

export const calculator = {
  add: (a, b) => {
    return a + b;
  },
  subtract: (a, b) => {
    return a - b;
  },
  divide: (a, b) => {
    return a / b;
  },
  multiply: (a, b) => {
    return a * b;
  },
};

export function caesarCipher(str, num) {
  const alphabet = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];

  const upperCaseAlphabet = [];

  upperCaseAlphabet[127] = "A";
  upperCaseAlphabet[128] = "B";
  upperCaseAlphabet[129] = "C";
  upperCaseAlphabet[130] = "D";
  upperCaseAlphabet[131] = "E";
  upperCaseAlphabet[132] = "F";
  upperCaseAlphabet[133] = "G";
  upperCaseAlphabet[134] = "H";
  upperCaseAlphabet[135] = "I";
  upperCaseAlphabet[136] = "J";
  upperCaseAlphabet[137] = "K";
  upperCaseAlphabet[138] = "L";
  upperCaseAlphabet[139] = "M";
  upperCaseAlphabet[140] = "N";
  upperCaseAlphabet[141] = "O";
  upperCaseAlphabet[142] = "P";
  upperCaseAlphabet[143] = "Q";
  upperCaseAlphabet[144] = "R";
  upperCaseAlphabet[145] = "S";
  upperCaseAlphabet[146] = "T";
  upperCaseAlphabet[147] = "U";
  upperCaseAlphabet[148] = "V";
  upperCaseAlphabet[149] = "W";
  upperCaseAlphabet[150] = "X";
  upperCaseAlphabet[151] = "Y";
  upperCaseAlphabet[152] = "Z";

  const asciiObjects = [];
  let currentIndex = 30;

  for (let i = 32; i <= 126; i++) {
    if (
      (i >= 32 && i <= 47) ||
      (i >= 58 && i <= 64) ||
      (i >= 91 && i <= 96) ||
      (i >= 123 && i <= 126)
    ) {
      asciiObjects[currentIndex] = String.fromCharCode(i);
      currentIndex++;
    }
  }

  let word = String(str).split("");

  const indexes = word.map((letter) => {
    if (letter !== letter.toLowerCase()) {
      return upperCaseAlphabet.indexOf(letter);
    }
    if (/[a-zA-Z]/.test(letter)) {
      return alphabet.indexOf(letter);
    } else {
      return asciiObjects.indexOf(letter);
    }
  });

  const newIndexes = indexes.map((index) => {
    if ((index >= 0 && index <= 25) || (index >= 127 && index <= 152)) {
      return index + num;
    } else {
      return index;
    }
  });

  const newWord = newIndexes
    .map((index) => {
      if (index == 26) {
        index = 0;
      }
      if (index == 27) {
        index = 1;
      }
      if (index == 28) {
        index = 2;
      }
      if (index == 153) {
        index = 127;
      }
      if (index == 154) {
        index = 128;
      }
      if (index == 155) {
        index = 129;
      } else index;
      return [alphabet[index], asciiObjects[index], upperCaseAlphabet[index]];
    })
    .flat()
    .join("");

  return newWord;
}

export function analyzeArray(arr) {
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const average = Math.round(
    arr.reduce((sum, num) => sum + num, 0) / arr.length
  );
  const length = arr.length;
  let object = {
    average,
    min,
    max,
    length,
  };

  return object;
}

// module.exports = capitalize;
// module.exports = reverseString;
