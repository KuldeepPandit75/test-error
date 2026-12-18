// [ERR-LNT-03] Linting Error: no-var and eqeqeq (loose equality == instead of ===)
export function isLegacyEnabled(flag) {
  var expected = "1";
  if (flag == expected) {
    return true;
  }
  return false;
}
