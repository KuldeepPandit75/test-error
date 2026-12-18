// [ERR-SYN-03] Syntax Error: Unclosed curly brace in function body
export function checkStatus(active) {
  if (active) {
    return "ACTIVE";
  }
  return "INACTIVE";
}
