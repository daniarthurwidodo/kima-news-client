import { RefreshControl, ScrollView } from "react-native";
import { RemoteContent } from "@/shared/components/RemoteContent";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Text } from "@/shared/components/ui/text";
import { useFeatureFlag } from "@/shared/hooks/useFeatureFlag";
import { FEATURE_FLAG } from "@/shared/models/featureFlag";
import { HomeHeader } from "./components/HomeHeader";
import { RenunganFeaturedCard } from "./components/RenunganFeaturedCard";
import { useHome } from "./hooks/useHome";

const NO_CONTENT_MESSAGE = "Belum ada konten";

function HomeContent() {
  const hasRenungan = useFeatureFlag(FEATURE_FLAG.RENUNGAN);
  const { renungan, isRefreshing, refresh } = useHome();
  const hasContent = hasRenungan;

  return (
    <ScreenContainer>
      <HomeHeader />
      <ScrollView
        contentContainerClassName="gap-3 pb-6"
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}
      >
        {hasRenungan && (
          <RemoteContent remote={renungan}>
            {(found) => <RenunganFeaturedCard renungan={found} />}
          </RemoteContent>
        )}
        {!hasContent && <Text className="text-center text-sm text-muted-foreground">{NO_CONTENT_MESSAGE}</Text>}
      </ScrollView>
    </ScreenContainer>
  );
}

export function HomeScreen() {
  return <HomeContent />;
}
