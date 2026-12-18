// [ERR-INT-06] Integration Error: Client sends Content-Type 'text/plain' to JSON-only endpoint (415)
export async function sendPlainTextToJsonApi(baseUrl: string) {
  const res = await fetch(`${baseUrl}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: '{"firstName":"Ada","lastName":"Lovelace"}',
  });
  return res.status;
}
