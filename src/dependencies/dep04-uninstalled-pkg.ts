// [ERR-DEP-04] Dependency Error: Importing an uninstalled package not declared in package.json
// FIX: `axios` is not declared in package.json, so the import was removed entirely.
// The request is now performed with the runtime built-in `fetch` API, which requires
// no additional dependency, and the response is explicitly typed.

const API_BASE_URL = "https://api.example.com/users";

export interface ExternalUser {
  id: string;
  name: string;
  email: string;
}

export async function fetchExternalUser(id: string): Promise<ExternalUser> {
  const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch user "${id}": ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as ExternalUser;
}
