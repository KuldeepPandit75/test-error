// [ERR-TYP-02] Type Error: Property 'email' is missing in type '{ id: number; name: string; }'
export interface UserProfile {
  id: number;
  name: string;
  email: string;
}

export const defaultUser: UserProfile = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
};
