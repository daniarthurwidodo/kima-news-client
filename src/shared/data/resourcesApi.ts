import { getJson } from "@/shared/data/httpClient";
import { listSchema } from "@/shared/models/http";
import { Resource, ResourceType, resourceSchema } from "@/shared/models/resource";

const RESOURCES_PATH = "/resources";

export type ResourceQuery = { type: ResourceType; query?: string; page: number; pageSize: number };
export type ResourcePage = { items: Resource[]; total: number };

export async function fetchResources({ type, query, page, pageSize }: ResourceQuery): Promise<ResourcePage> {
  const params = [`type=${encodeURIComponent(type)}`, `page=${page}`, `pageSize=${pageSize}`];
  if (query) params.push(`q=${encodeURIComponent(query)}`);

  const body = await getJson(`${RESOURCES_PATH}?${params.join("&")}`, listSchema(resourceSchema));
  return { items: body.data, total: body.meta?.total ?? body.data.length };
}
