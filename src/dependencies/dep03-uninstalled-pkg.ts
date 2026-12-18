// [ERR-DEP-03] Dependency Error (Medium): Importing an uninstalled package not declared in package.json
import axios from "axios";

export async function fetchExternalUser(id: string) {
  const response = await axios.get(`https://api.example.com/users/${id}`);
  return response.data;
}
