// [ERR-INT-03] Integration Error: Client sends { fullName } while /api/users requires { firstName, lastName }
export async function createUserSchemaMismatch(baseUrl: string) {
  const res = await fetch(`${baseUrl}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName: "Ada Lovelace" }),
  });
  return res.json();
}
