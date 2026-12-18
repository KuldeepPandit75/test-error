// [ERR-RUN-03] Runtime Error: ReferenceError - undeclared variable access
export function readUndeclaredVariable() {
  return undeclaredRuntimeSecret + 1;
}
