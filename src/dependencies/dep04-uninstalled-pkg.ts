// [ERR-DEP-04] Dependency Error: Importing an uninstalled package not declared in package.json
// Replaced axios with native fetch

export async function fetchExternalUser(id: string) {
  const response = await fetch(`https://api.example.com/users/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }
  return response.json();
}