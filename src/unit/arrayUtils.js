export function sumArray(arr) {
  return arr.reduce((sum, value) => sum + value, 0);
}

export function sum(arr) {
  return sumArray(arr);
}

export function sumAll(arr) {
  return sumArray(arr);
}

export function calculateSum(arr) {
  return sumArray(arr);
}

export default sumArray;
