import { FeatureGate } from "@/shared/components/FeatureGate";
import { PlaceholderScreen } from "@/shared/components/PlaceholderScreen";
import { TAB_FEATURES } from "@/shared/models/featureFlag";

export function ResourcesScreen() {
  return (
    <FeatureGate anyOf={TAB_FEATURES.resources}>
      <PlaceholderScreen title="Resources" />
    </FeatureGate>
  );
}
