import { FlatList } from "react-native";
import { FeatureGate } from "@/shared/components/FeatureGate";
import { RemoteContent } from "@/shared/components/RemoteContent";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Text } from "@/shared/components/ui/text";
import { TAB_FEATURES } from "@/shared/models/featureFlag";
import { GivingHeaderCard } from "./components/GivingHeaderCard";
import { PersembahanCard } from "./components/PersembahanCard";
import { usePersembahans } from "./hooks/usePersembahans";

const EMPTY_MESSAGE = "Belum ada data persembahan";

function GivingContent() {
  const persembahans = usePersembahans();

  return (
    <ScreenContainer>
      <Text role="heading" className="font-nunito-extrabold text-2xl">
        Giving
      </Text>
      <GivingHeaderCard />
      <RemoteContent remote={persembahans}>
        {(items) =>
          items.length === 0 ? (
            <Text className="text-center text-sm text-muted-foreground">{EMPTY_MESSAGE}</Text>
          ) : (
            <FlatList
              data={items}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <PersembahanCard persembahan={item} />}
              contentContainerClassName="gap-3"
            />
          )
        }
      </RemoteContent>
    </ScreenContainer>
  );
}

export function GivingScreen() {
  return (
    <FeatureGate anyOf={TAB_FEATURES.giving}>
      <GivingContent />
    </FeatureGate>
  );
}
