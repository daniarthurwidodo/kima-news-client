import { useContext, useEffect, useRef, useState } from "react";
import { ApiError, FeatureDisabledError } from "@/shared/data/httpClient";
import { logger } from "@/shared/lib/logger";
import { RefreshFeatureFlagsContext } from "./featureFlagsContext";

export type RemoteData<Data> = {
  data?: Data;
  isLoading: boolean;
  errorMessage: string | null;
  isUnavailable: boolean;
  reload: () => void;
};
type Answer<Data> = { data?: Data; errorMessage: string | null; isUnavailable: boolean };

export const NETWORK_ERROR_MESSAGE = "Tidak bisa terhubung ke server";

async function settle<Data>(load: () => Promise<Data>): Promise<Answer<Data>> {
  try {
    return { data: await load(), errorMessage: null, isUnavailable: false };
  } catch (error) {
    if (error instanceof FeatureDisabledError) return { errorMessage: null, isUnavailable: true };

    logger.warn("Could not load data", { error: String(error) });
    const errorMessage = error instanceof ApiError ? error.message : NETWORK_ERROR_MESSAGE;
    return { errorMessage, isUnavailable: false };
  }
}

/** Loads again when `key` changes or on `reload`. `load` may be an inline function. */
export function useRemoteData<Data>(key: string, load: () => Promise<Data>): RemoteData<Data> {
  const [attempt, setAttempt] = useState(0);
  const [answered, setAnswered] = useState<Answer<Data> & { key: string; requestKey: string }>();
  const refreshFlags = useContext(RefreshFeatureFlagsContext);
  const latestLoad = useRef(load);
  const requestKey = `${key}#${attempt}`;

  useEffect(() => {
    latestLoad.current = load;
  });

  useEffect(() => {
    let isStale = false;
    async function run() {
      const answer = await settle(latestLoad.current);
      if (isStale) return;
      setAnswered({ ...answer, key, requestKey });
      if (answer.isUnavailable) refreshFlags();
    }
    run();
    return () => {
      isStale = true;
    };
  }, [key, requestKey, refreshFlags]);

  const current = answered?.key === key ? answered : undefined;
  return {
    data: current?.data,
    isLoading: answered?.requestKey !== requestKey,
    errorMessage: current?.errorMessage ?? null,
    isUnavailable: current?.isUnavailable ?? false,
    reload: () => setAttempt((count) => count + 1),
  };
}
