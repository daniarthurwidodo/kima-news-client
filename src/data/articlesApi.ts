import { Article } from "../types/article";
import { getJson } from "./httpClient";

const ARTICLES_PATH = "/articles";

export async function fetchArticles(): Promise<Article[]> {
  const body = (await getJson(ARTICLES_PATH)) as { articles?: unknown };
  if (!Array.isArray(body?.articles)) throw new Error("Unexpected articles response shape");
  return body.articles as Article[];
}
