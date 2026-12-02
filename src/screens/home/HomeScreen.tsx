import { RefreshControl, ScrollView, View } from "react-native";
import { RemoteContent } from "@/shared/components/RemoteContent";
import { Text } from "@/shared/components/ui/text";
import { RESOURCE_TYPE } from "@/shared/models/resource";
import { HomeHeader } from "./components/HomeHeader";
import { RenunganFeaturedCard } from "./components/RenunganFeaturedCard";
import { SectionRail } from "./components/SectionRail";
import { useHome } from "./hooks/useHome";

const NO_CONTENT_MESSAGE = "Belum ada konten";
const WARTA_LABEL = "Warta";
const KOTBAH_LABEL = "Kotbah";

function HomeContent() {
  const { renungan, warta, kotbah, isRenunganEnabled, isResourcesEnabled, isRefreshing, refresh } = useHome();
  const hasContent = isRenunganEnabled || isResourcesEnabled;

  return (
    <View className="flex-1 bg-background">
      <HomeHeader />
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-6 px-4 pb-8 pt-4"
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}
      >
        {isRenunganEnabled && (
          <RemoteContent remote={renungan}>
            {(found) => <RenunganFeaturedCard renungan={found} />}
          </RemoteContent>
        )}
        {isResourcesEnabled && (
          <>
            <SectionRail label={WARTA_LABEL} type={RESOURCE_TYPE.WARTA} rail={warta} />
            <SectionRail label={KOTBAH_LABEL} type={RESOURCE_TYPE.KOTBAH} rail={kotbah} />
          </>
        )}
        {!hasContent && <Text className="text-center text-sm text-muted-foreground">{NO_CONTENT_MESSAGE}</Text>}
      </ScrollView>
    </View>
  );
}

export function HomeScreen() {
  return <HomeContent />;
}
