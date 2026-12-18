// [ERR-RUN-02] Runtime Error: TypeError - handler is not a function
export function invokeNonFunction() {
  const handler = { run: true };
  return handler();
}
