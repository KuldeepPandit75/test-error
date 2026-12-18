// [ERR-TYP-09] Fixed: explicit parameter type so it is not implicitly `any` under strict.
export function serializePayload(payload: unknown): string {
  return JSON.stringify(payload);
}
