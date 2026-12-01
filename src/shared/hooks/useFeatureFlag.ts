import { useContext } from "react";
import { FeatureFlagKey } from "@/shared/models/featureFlag";
import { FeatureFlagsContext, RefreshFeatureFlagsContext } from "./featureFlagsContext";

export function useFeatureFlags() {
  return useContext(FeatureFlagsContext);
}

export function useRefreshFeatureFlags() {
  return useContext(RefreshFeatureFlagsContext);
}

export function useFeatureFlag(key: FeatureFlagKey): boolean {
  return useFeatureFlags()[key];
}
