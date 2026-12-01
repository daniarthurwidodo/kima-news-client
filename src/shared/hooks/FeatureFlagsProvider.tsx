import type { ReactNode } from "react";
import { FeatureFlagsContext, RefreshFeatureFlagsContext } from "./featureFlagsContext";
import { useFeatureFlagsSource } from "./useFeatureFlagsSource";

export function FeatureFlagsProvider({ children }: { children: ReactNode }) {
  const { flags, isCacheRead, refresh } = useFeatureFlagsSource();

  // Waiting for the (local) cache avoids showing a disabled tab for an instant.
  if (!isCacheRead) return null;

  return (
    <RefreshFeatureFlagsContext.Provider value={refresh}>
      <FeatureFlagsContext.Provider value={flags}>{children}</FeatureFlagsContext.Provider>
    </RefreshFeatureFlagsContext.Provider>
  );
}
