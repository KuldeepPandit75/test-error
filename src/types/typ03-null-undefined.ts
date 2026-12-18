// [ERR-TYP-03] Type Error (Easy-Medium): Argument of type 'string | null' is not assignable to parameter of type 'string'
function getLength(value: string): number {
  return value.length;
}

export function measureNullable(input: string | null): number {
  return getLength(input);
}
