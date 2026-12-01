import { fetchResources } from "@/shared/data/resourcesApi";
import type { ResourceType } from "@/shared/models/resource";
import { useRemoteData } from "./useRemoteData";

export const RESOURCES_PAGE_SIZE = 20;

// `enabled` is false while the feature flag is off, so nothing is fetched.
export function useResources(type: ResourceType, pageSize = RESOURCES_PAGE_SIZE, enabled = true) {
  return useRemoteData(`resources:${type}:${pageSize}`, () => fetchResources(type, pageSize), enabled);
}
