import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, View } from "react-native";
import { FeatureGate } from "@/shared/components/FeatureGate";
import { LoadingView } from "@/shared/components/LoadingView";
import { RemoteContent } from "@/shared/components/RemoteContent";
import { ResourceCard } from "@/shared/components/ResourceCard";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { SearchBar } from "@/shared/components/SearchBar";
import { Text } from "@/shared/components/ui/text";
import { useResources } from "@/shared/hooks/useResources";
import { cn } from "@/shared/lib/utils";
import { TAB_FEATURES } from "@/shared/models/featureFlag";
import { RESOURCE_TYPE, ResourceType } from "@/shared/models/resource";
import { useDebouncedSearch } from "./hooks/useDebouncedSearch";

const TABS: { type: ResourceType; label: string }[] = [
  { type: RESOURCE_TYPE.WARTA, label: "Warta" },
  { type: RESOURCE_TYPE.KOTBAH, label: "Kotbah" },
];
const PAGE_END_THRESHOLD = 0.5;

function toResourceType(value: string | undefined): ResourceType {
  return TABS.find((tab) => tab.type === value)?.type ?? RESOURCE_TYPE.WARTA;
}

function ResourceList({ type, label }: { type: ResourceType; label: string }) {
  const [search, setSearch] = useState("");
  const query = useDebouncedSearch(search);
  const resources = useResources(type, { query });

  return (
    <>
      <SearchBar value={search} onChangeText={setSearch} placeholder={`Cari ${label.toLowerCase()}`} />
      <RemoteContent remote={resources}>
        {(items) =>
          items.length === 0 ? (
            <Text className="text-center text-sm text-muted-foreground">{`Belum ada ${label}`}</Text>
          ) : (
            <FlatList
              testID="resources-list"
              data={items}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <ResourceCard resource={item} />}
              contentContainerClassName="gap-4 py-2"
              onEndReached={() => void resources.loadMore()}
              onEndReachedThreshold={PAGE_END_THRESHOLD}
              ListFooterComponent={resources.isLoadingMore ? <LoadingView /> : undefined}
            />
          )
        }
      </RemoteContent>
    </>
  );
}

function ResourcesContent() {
  const { type } = useLocalSearchParams<{ type?: string }>();
  const [selected, setSelected] = useState<ResourceType>(toResourceType(type));
  const selectedLabel = TABS.find((tab) => tab.type === selected)?.label ?? "";

  return (
    <ScreenContainer>
      <Text role="heading" className="font-nunito-extrabold text-2xl">
        Resources
      </Text>
      <View className="flex-row gap-2">
        {TABS.map((tab) => {
          const isSelected = tab.type === selected;
          return (
            <Pressable
              key={tab.type}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => setSelected(tab.type)}
              className={cn("rounded-full px-4 py-1.5", isSelected ? "bg-foreground" : "bg-secondary")}
            >
              <Text className={cn("font-nunito-semibold text-sm", isSelected ? "text-background" : "text-secondary-foreground")}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <ResourceList key={selected} type={selected} label={selectedLabel} />
    </ScreenContainer>
  );
}

export function ResourcesScreen() {
  return (
    <FeatureGate anyOf={TAB_FEATURES.resources}>
      <ResourcesContent />
    </FeatureGate>
  );
}
