import { FeatureGate } from "@/shared/components/FeatureGate";
import { PlaceholderScreen } from "@/shared/components/PlaceholderScreen";
import { TAB_FEATURES } from "@/shared/models/featureFlag";

export function ContactsScreen() {
  return (
    <FeatureGate anyOf={TAB_FEATURES.contacts}>
      <PlaceholderScreen title="Contacts" />
    </FeatureGate>
  );
}
