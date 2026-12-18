// [ERR-RUN-08] Runtime Error: TypeError - Assignment to constant variable
export function reassignConstant() {
  const serverPort = 3000;
  serverPort = 4000;
  return serverPort;
}
