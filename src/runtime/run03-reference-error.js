// [ERR-RUN-03] Runtime Error: ReferenceError - undeclared variable access
export function readUndeclaredVariable() {
  // eslint-disable-next-line no-undef
  return undeclaredRuntimeSecret + 1;
}
