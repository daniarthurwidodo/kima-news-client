import type { ReactNode } from "react";
import { FeatureFlagsContext } from "./featureFlagsContext";
import { useFeatureFlagsSource } from "./useFeatureFlagsSource";

export function FeatureFlagsProvider({ children }: { children: ReactNode }) {
  const { flags, isCacheRead } = useFeatureFlagsSource();

  // Waiting for the (local) cache avoids showing a disabled tab for an instant.
  if (!isCacheRead) return null;

  return <FeatureFlagsContext.Provider value={flags}>{children}</FeatureFlagsContext.Provider>;
}
