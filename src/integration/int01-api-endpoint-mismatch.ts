// [ERR-INT-01] Integration Error: Client calls '/api/v1/users' but server exposes '/api/users' (404 mismatch)
export async function fetchUsersWrongEndpoint(baseUrl: string) {
  const res = await fetch(`${baseUrl}/api/v1/users`);
  if (!res.ok) {
    throw new Error(`Endpoint mismatch: HTTP ${res.status}`);
  }
  return res.json();
}
