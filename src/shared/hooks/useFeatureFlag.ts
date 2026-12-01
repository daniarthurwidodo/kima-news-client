import { useContext } from "react";
import { FeatureFlagKey } from "@/shared/models/featureFlag";
import { FeatureFlagsContext } from "./featureFlagsContext";

export function useFeatureFlags() {
  return useContext(FeatureFlagsContext);
}

export function useFeatureFlag(key: FeatureFlagKey): boolean {
  return useFeatureFlags()[key];
}
