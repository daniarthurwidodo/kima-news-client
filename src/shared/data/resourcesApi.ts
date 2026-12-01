import { getJson } from "@/shared/data/httpClient";
import { listSchema } from "@/shared/models/http";
import { Resource, ResourceType, resourceSchema } from "@/shared/models/resource";

const RESOURCES_PATH = "/resources";

export async function fetchResources(type: ResourceType, pageSize: number): Promise<Resource[]> {
  const query = `type=${encodeURIComponent(type)}&pageSize=${pageSize}`;
  return (await getJson(`${RESOURCES_PATH}?${query}`, listSchema(resourceSchema))).data;
}
