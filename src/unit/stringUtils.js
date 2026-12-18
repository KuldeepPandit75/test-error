// Buggy string implementations for unit test failure cases ERR-UNIT-06 through ERR-UNIT-09

export function capitalize(str) {
  return str.toLowerCase(); // [ERR-UNIT-06] Bug: fails to uppercase first character
}

export function reverseString(str) {
  return str.split("").join(""); // [ERR-UNIT-07] Bug: missing .reverse()
}

export function truncate(str, maxLength) {
  if (str.length < maxLength) return str;
  return str; // [ERR-UNIT-08] Bug: never slices or appends ellipsis
}

export function countWords(text) {
  return text.trim().split(",").length; // [ERR-UNIT-09] Bug: splits on comma instead of whitespace
}
