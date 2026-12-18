import { capitalize, reverseString, truncate, countWords } from "../../src/unit/stringUtils.js";

// [ERR-UNIT-06] Expected "Hello", receives "hello"
test("capitalizes the first character", () => {
  expect(capitalize("hello")).toBe("Hello");
});

// [ERR-UNIT-07] Expected "cba", receives "abc"
test("reverses a string", () => {
  expect(reverseString("abc")).toBe("cba");
});

// [ERR-UNIT-08] Expected "abc...", receives "abcdef"
test("truncates long strings with ellipsis", () => {
  expect(truncate("abcdef", 3)).toBe("abc...");
});

// [ERR-UNIT-09] Expected 3, receives 1
test("counts space-separated words", () => {
  expect(countWords("one two three")).toBe(3);
});
