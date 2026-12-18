// [ERR-TYP-05] Type Error: Type 'number' is not assignable to type 'string' in async return type
export async function fetchOrderCode(): Promise<string> {
  return "404";
}