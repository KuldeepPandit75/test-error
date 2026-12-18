// [ERR-LNT-02] Linting Error: prefer-const (variable 'maxRetries' is never reassigned)
export function getMaxRetries() {
  let maxRetries = 3;
  return maxRetries;
}
