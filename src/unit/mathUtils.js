export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function clampValue(value, min, max) {
  return clamp(value, min, max);
}

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function multiply(a, b) {
  return a * b;
}

export function divide(a, b) {
  return a / b;
}

export function round(value) {
  return Math.round(value);
}

export function abs(value) {
  return Math.abs(value);
}

export default clamp;
