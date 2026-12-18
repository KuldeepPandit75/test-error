// [ERR-RUN-06] Runtime Error: SyntaxError thrown at runtime by JSON.parse on malformed payload
export function parseMalformedJsonAtRuntime() {
  const rawPayload = "{brokenKey: 'missing quotes'}";
  return JSON.parse(rawPayload);
}
