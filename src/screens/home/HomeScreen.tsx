import { PlaceholderScreen } from "@/shared/components/PlaceholderScreen";
import { useFeatureFlag } from "@/shared/hooks/useFeatureFlag";
import { FEATURE_FLAG } from "@/shared/models/featureFlag";

export function HomeScreen() {
  const hasRenungan = useFeatureFlag(FEATURE_FLAG.RENUNGAN);
  const hasResources = useFeatureFlag(FEATURE_FLAG.RESOURCES);
  const hasContent = hasRenungan || hasResources;

  return <PlaceholderScreen title="Home" message={hasContent ? undefined : "Belum ada konten"} />;
}
