// [ERR-INT-07] Integration Error: SQL query references 'user_email' column while table schema uses 'email_address'
export const userTableSchema = {
  table: "users",
  columns: ["id", "email_address", "created_at"] as const,
};

export function buildBrokenUserSelectQuery(userId: number): string {
  return `SELECT id, user_email FROM ${userTableSchema.table} WHERE id = ${userId}`;
}
