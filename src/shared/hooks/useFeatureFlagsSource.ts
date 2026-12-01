import { useCallback, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";
import { fetchFeatureFlags } from "@/shared/data/featureFlagsApi";
import { readCachedFlags, writeCachedFlags } from "@/shared/data/featureFlagsCache";
import { logger } from "@/shared/lib/logger";
import { DEFAULT_FLAGS, resolveFlags } from "@/shared/models/featureFlag";

const FOREGROUND_STATE = "active";

export function useFeatureFlagsSource() {
  const [flags, setFlags] = useState(DEFAULT_FLAGS);
  const [isCacheRead, setIsCacheRead] = useState(false);
  const latest = useRef(DEFAULT_FLAGS);
  const hasServerFlags = useRef(false);

  const apply = useCallback((incoming: Record<string, boolean>) => {
    latest.current = resolveFlags(latest.current, incoming);
    setFlags(latest.current);
  }, []);

  // A failed refresh keeps the last good value.
  const refresh = useCallback(async () => {
    try {
      apply(await fetchFeatureFlags());
      hasServerFlags.current = true;
      await writeCachedFlags(latest.current);
    } catch (error) {
      logger.warn("Could not refresh feature flags", { error: String(error) });
    }
  }, [apply]);

  useEffect(() => {
    async function loadOnLaunch() {
      const cached = await readCachedFlags();
      if (cached && !hasServerFlags.current) apply(cached);
      setIsCacheRead(true);
      await refresh();
    }
    loadOnLaunch();
  }, [apply, refresh]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === FOREGROUND_STATE) refresh();
    });
    return () => subscription.remove();
  }, [refresh]);

  return { flags, isCacheRead, refresh };
}
