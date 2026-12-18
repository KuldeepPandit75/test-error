// [ERR-TYP-04] Type Error: Argument of type 'string | null' is not assignable to parameter of type 'string'
function getLength(value: string): number {
  return value.length;
}

export function measureNullable(input: string | null): number {
  return input ? input.length : 0;
}