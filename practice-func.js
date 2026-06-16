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
    if (/[a-zA-Z]/.test(letter)) {
      return alphabet.indexOf(letter);
    } else {
      return asciiObjects.indexOf(letter);
    }
  });
  console.log(indexes);
  const newIndexes = indexes.map((index) => {
    if (index >= 0 && index <= 25) {
      return index + num;
    } else {
      return index;
    }
  });

  console.log(newIndexes);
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
      return [alphabet[index], asciiObjects[index]];
    })
    .flat()
    .join("");

  console.log(newWord);

  return newWord;
}

export function annalyzeArray(arr) {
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

  console.log(object);
  return object;
}

// module.exports = capitalize;
// module.exports = reverseString;
