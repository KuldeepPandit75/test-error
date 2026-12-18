// [ERR-TYP-09] Type Error: Parameter 'payload' implicitly has an 'any' type under strict: true
export function serializePayload(payload) {
  return JSON.stringify(payload);
}
