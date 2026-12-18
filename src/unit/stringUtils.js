/**
 * String utility helpers.
 */

export function capitalize(str) {
  if (typeof str !== "string" || str.length === 0) {
    return "";
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverseString(str) {
  if (typeof str !== "string") {
    return "";
  }
  return Array.from(str).reverse().join("");
}

export function truncate(str, length) {
  if (typeof str !== "string") {
    return "";
  }
  if (typeof length !== "number" || Number.isNaN(length) || length < 0) {
    return str;
  }
  if (str.length <= length) {
    return str;
  }
  return str.slice(0, length) + "...";
}

export function countWords(str) {
  if (typeof str !== "string") {
    return 0;
  }
  const trimmed = str.trim();
  if (trimmed.length === 0) {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}
