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

  let word = String(str).split("");

  const indexes = word.map((letter) => alphabet.indexOf(letter));
  const newIndexes = indexes.map((index) => index + num);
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
      } else index;
      return alphabet[index];
    })
    .join("");

  return newWord;
}

// module.exports = capitalize;
// module.exports = reverseString;
