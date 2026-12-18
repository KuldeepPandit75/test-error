// [ERR-INT-02] Integration Error: Client sends PUT to '/api/users' which only implements GET and POST (405)
export async function updateUserWrongMethod(baseUrl: string) {
  const res = await fetch(`${baseUrl}/api/users`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firstName: "Ada", lastName: "Lovelace" }),
  });
  return res.status;
}
