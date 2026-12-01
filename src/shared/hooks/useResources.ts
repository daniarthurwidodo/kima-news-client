import { useContext, useEffect, useRef, useState } from "react";
import { fetchResources } from "@/shared/data/resourcesApi";
import { logger } from "@/shared/lib/logger";
import type { Resource, ResourceType } from "@/shared/models/resource";
import { RefreshFeatureFlagsContext } from "./featureFlagsContext";
import { settle } from "./useRemoteData";

export const RESOURCES_PAGE_SIZE = 20;

type UseResourcesOptions = { query?: string; pageSize?: number; enabled?: boolean };
type Loaded = {
  key: string;
  requestKey: string;
  items: Resource[];
  total: number;
  errorMessage: string | null;
  isUnavailable: boolean;
};

// Pages accumulate for infinite scroll; a new type, query or page size starts again at page 1.
export function useResources(
  type: ResourceType,
  { query = "", pageSize = RESOURCES_PAGE_SIZE, enabled = true }: UseResourcesOptions = {},
) {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState<Loaded>();
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadingMore = useRef(false);
  const refreshFlags = useContext(RefreshFeatureFlagsContext);
  const key = `resources:${type}:${query}:${pageSize}`;
  const requestKey = `${key}#${attempt}`;

  useEffect(() => {
    if (!enabled) return;
    let isStale = false;

    async function run() {
      const answer = await settle(() => fetchResources({ type, query, page: 1, pageSize }));
      if (isStale) return;
      setLoaded({
        key,
        requestKey,
        items: answer.data?.items ?? [],
        total: answer.data?.total ?? 0,
        errorMessage: answer.errorMessage,
        isUnavailable: answer.isUnavailable,
      });
      if (answer.isUnavailable) refreshFlags();
    }
    run();
    return () => {
      isStale = true;
    };
  }, [type, query, pageSize, key, requestKey, enabled, refreshFlags]);

  const current = loaded?.key === key ? loaded : undefined;
  const isFailed = Boolean(current && (current.errorMessage !== null || current.isUnavailable));
  const hasMore = Boolean(current && !isFailed && current.items.length < current.total);

  // The ref stops a second `onEndReached` firing before the state update lands.
  async function loadMore() {
    if (!enabled || !current || isFailed || !hasMore || loadingMore.current) return;
    loadingMore.current = true;
    setIsLoadingMore(true);
    const nextPage = Math.floor(current.items.length / pageSize) + 1;
    try {
      const page = await fetchResources({ type, query, page: nextPage, pageSize });
      setLoaded((state) =>
        state && state.key === key ? { ...state, items: [...state.items, ...page.items], total: page.total } : state,
      );
    } catch (error) {
      logger.warn("Could not load more resources", { error: String(error) });
    } finally {
      loadingMore.current = false;
      setIsLoadingMore(false);
    }
  }

  return {
    data: enabled && !isFailed ? current?.items : undefined,
    isLoading: enabled && loaded?.requestKey !== requestKey,
    errorMessage: (enabled ? current?.errorMessage : null) ?? null,
    isUnavailable: (enabled ? current?.isUnavailable : false) ?? false,
    hasMore,
    isLoadingMore,
    loadMore,
    reload: () => setAttempt((count) => count + 1),
  };
}
