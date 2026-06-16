// const capitalize = require("./practice-func.js");
import {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} from "./practice-func.js";

test("returns a string with the first character capitalized", () => {
  let word = "butterfly";
  let capWord = "Butterfly";
  expect(capitalize(word)).toBe(capWord);
});

test("returns a reverse string", () => {
  let word = "lorenzo";
  let reverse = "oznerol";
  expect(reverseString(word)).toBe(reverse);
});

test("return correct calculation", () => {
  expect(calculator.add(2, 2)).toBe(4);
  expect(calculator.subtract(5, 2)).toBe(3);
  expect(calculator.divide(2, 2)).toBe(1);
  expect(calculator.multiply(2, 3)).toBe(6);
});

test("returns each character shifted", () => {
  let str = "NEW MESSAGE: 'you're hired!'";
  let num = 3;
  let res1 = "QHZ PHVVDJH: 'brx'uh kluhg!'";
  expect(caesarCipher(str, num)).toBe(res1);
});

test("returns an objects with properties and given numbers as their values", () => {
  let array = [26, 51, 5];

  let object = {
    average: 27,
    min: 5,
    max: 51,
    length: 3,
  };

  expect(analyzeArray(array)).toEqual(object);
});
