// [ERR-TYP-04] Type Error: Argument of type 'string | null' is not assignable to parameter of type 'string'
function getLength(value: string | null): number {
  if (value === null) return 0;
  return value.length;
}

export function measureNullable(input: string | null): number {
  return getLength(input);
}