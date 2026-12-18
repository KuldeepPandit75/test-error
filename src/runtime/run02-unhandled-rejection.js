// [ERR-RUN-02] Runtime Error (Medium-Hard): Unhandled Promise rejection during async execution
export function triggerUnhandledRejection() {
  return Promise.reject(new Error("Runtime failure: upstream connection dropped"));
}
