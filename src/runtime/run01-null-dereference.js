// [ERR-RUN-01] Runtime Error: TypeError - Cannot read properties of null
export function readNullProfile() {
  const user = null;
  return user.profile.name;
}
