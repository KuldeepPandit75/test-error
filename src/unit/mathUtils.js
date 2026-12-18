// [ERR-UNIT-02] Logic Error: ignores upper bound max
export function clamp(value, min, max) {
  if (value < min) return min;
  return value;
}
