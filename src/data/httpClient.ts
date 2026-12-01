import { API_BASE_URL } from "../config";

export async function getJson(path: string): Promise<unknown> {
  const url = `${API_BASE_URL}${path}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${url}`);
  return response.json();
}
