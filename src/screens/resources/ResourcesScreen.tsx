import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { FlatList } from "react-native";
import { FeatureGate } from "@/shared/components/FeatureGate";
import { RemoteContent } from "@/shared/components/RemoteContent";
import { ResourceCard } from "@/shared/components/ResourceCard";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Text } from "@/shared/components/ui/text";
import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { useResources } from "@/shared/hooks/useResources";
import { TAB_FEATURES } from "@/shared/models/featureFlag";
import { RESOURCE_TYPE, ResourceType } from "@/shared/models/resource";

const TABS: { type: ResourceType; label: string }[] = [
  { type: RESOURCE_TYPE.WARTA, label: "Warta" },
  { type: RESOURCE_TYPE.KOTBAH, label: "Kotbah" },
];

function toResourceType(value: string | undefined): ResourceType {
  return TABS.find((tab) => tab.type === value)?.type ?? RESOURCE_TYPE.WARTA;
}

function ResourceList({ type }: { type: ResourceType }) {
  const resources = useResources(type);
  const label = TABS.find((tab) => tab.type === type)?.label ?? "";

  return (
    <RemoteContent remote={resources}>
      {(items) =>
        items.length === 0 ? (
          <Text className="text-center text-sm text-muted-foreground">{`Belum ada ${label}`}</Text>
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ResourceCard resource={item} />}
            contentContainerClassName="gap-3"
          />
        )
      }
    </RemoteContent>
  );
}

function ResourcesContent() {
  const { type } = useLocalSearchParams<{ type?: string }>();
  const [selected, setSelected] = useState<ResourceType>(toResourceType(type));

  return (
    <ScreenContainer>
      <Text role="heading" className="font-nunito-extrabold text-2xl">
        Resources
      </Text>
      <Tabs value={selected} onValueChange={(value) => setSelected(toResourceType(value))}>
        <TabsList>
          {TABS.map((tab) => (
            <TabsTrigger key={tab.type} value={tab.type}>
              <Text>{tab.label}</Text>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <ResourceList type={selected} />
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
