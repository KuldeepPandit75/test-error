// [ERR-SYN-10] Syntax Error: Duplicate default export in ES module
export default function primaryHandler() {
  return "primary";
}

export default function secondaryHandler() {
  return "secondary";
}
