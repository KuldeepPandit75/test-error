// [ERR-TYP-03] Type Error: Object literal may only specify known properties ('unknownRole' does not exist)
interface RoleConfig {
  id: number;
  role: "admin" | "viewer";
}

export const roleEntry: RoleConfig = {
  id: 42,
  role: "admin",
  unknownRole: true,
};
