export function add(a, b) {
  const unused = 10; // [ERR-LNT-01] ESLint no-unused-vars error

  return a + b;
}
