// [ERR-TYP-08] Type Error: Property 'toUpperCase' does not exist on type 'string | number'
export function formatCode(code: string | number): string {
  return code.toUpperCase();
}
