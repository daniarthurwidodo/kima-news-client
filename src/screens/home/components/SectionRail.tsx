import { useRouter } from "expo-router";
import { FlatList, Pressable, View } from "react-native";
import { ResourceCard } from "@/shared/components/ResourceCard";
import { RemoteContent } from "@/shared/components/RemoteContent";
import { Text } from "@/shared/components/ui/text";
import type { RemoteData } from "@/shared/hooks/useRemoteData";
import type { Resource, ResourceType } from "@/shared/models/resource";

const SEE_ALL_LABEL = "See All";

function Separator() {
  return <View className="w-3" />;
}

type SectionRailProps = { label: string; type: ResourceType; rail: RemoteData<Resource[]> };

export function SectionRail({ label, type, rail }: SectionRailProps) {
  const router = useRouter();
  const openAll = () => router.push({ pathname: "/(tabs)/resources", params: { type } });

  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between">
        <Text className="font-nunito-extrabold text-2xl">{`${label} Terbaru`}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={`Lihat semua ${label}`} onPress={openAll}>
          <Text className="font-nunito-bold text-xs uppercase tracking-wider text-muted-foreground">{SEE_ALL_LABEL}</Text>
        </Pressable>
      </View>
      <RemoteContent remote={rail}>
        {(resources) =>
          resources.length === 0 ? (
            <Text className="text-sm text-muted-foreground">{`Belum ada ${label}`}</Text>
          ) : (
            <FlatList
              horizontal
              className="-mx-4"
              contentContainerClassName="px-4"
              data={resources}
              keyExtractor={(resource) => resource.id}
              renderItem={({ item }) => <ResourceCard resource={item} variant="compact" />}
              ItemSeparatorComponent={Separator}
              showsHorizontalScrollIndicator={false}
            />
          )
        }
      </RemoteContent>
    </View>
  );
}
