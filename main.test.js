const capitalize = require("./main.js");

test("returns a string with the first character capitalized", () => {
  expect(capitalize(butterfly)).toBe(Butterfly);
});
