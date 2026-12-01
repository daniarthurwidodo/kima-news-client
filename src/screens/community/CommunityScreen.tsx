import { FeatureGate } from "@/shared/components/FeatureGate";
import { PlaceholderScreen } from "@/shared/components/PlaceholderScreen";
import { TAB_FEATURES } from "@/shared/models/featureFlag";

export function CommunityScreen() {
  return (
    <FeatureGate anyOf={TAB_FEATURES.community}>
      <PlaceholderScreen title="Community" />
    </FeatureGate>
  );
}
