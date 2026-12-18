// [ERR-INT-04] Integration Error: Client sends 'X-API-Key' header while server requires 'Authorization: Bearer'
export async function fetchWithWrongAuthHeader(baseUrl: string, token: string) {
  const res = await fetch(`${baseUrl}/api/users`, {
    headers: { "X-API-Key": token },
  });
  return res.status;
}
