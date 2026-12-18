// [ERR-TYP-08] Fixed: narrow the union before calling string-only methods.
export function formatCode(code: string | number): string {
  if (typeof code === "string") {
    return code.toUpperCase();
  }

  return String(code).toUpperCase();
}
