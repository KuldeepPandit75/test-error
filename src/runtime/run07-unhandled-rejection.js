// [ERR-RUN-07] Runtime Error: Unhandled Promise rejection during async execution
export function triggerUnhandledRejection() {
  return Promise.reject(new Error("Runtime failure: upstream connection dropped"));
}
