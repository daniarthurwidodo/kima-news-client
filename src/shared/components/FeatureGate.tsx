import type { ReactNode } from "react";
import { FeatureUnavailableView } from "@/shared/components/FeatureUnavailableView";
import { useFeatureFlags } from "@/shared/hooks/useFeatureFlag";
import { FeatureFlagKey, isAnyEnabled } from "@/shared/models/featureFlag";

export function FeatureGate({ anyOf, children }: { anyOf: FeatureFlagKey[]; children: ReactNode }) {
  const flags = useFeatureFlags();
  return isAnyEnabled(flags, anyOf) ? children : <FeatureUnavailableView />;
}
