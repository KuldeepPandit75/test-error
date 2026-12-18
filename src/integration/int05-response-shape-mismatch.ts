// [ERR-INT-05] Integration Error: Server returns { data: { items } } but client reads response.results
export async function parseUsersWrongResponseShape(baseUrl: string, token: string) {
  const res = await fetch(`${baseUrl}/api/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const payload = (await res.json()) as { results: Array<{ id: number }> };
  return payload.results.map((u) => u.id);
}
