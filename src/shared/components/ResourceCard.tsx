import { CirclePlay } from "lucide-react-native";
import { Pressable, View } from "react-native";
import { Card } from "@/shared/components/ui/card";
import { Icon } from "@/shared/components/ui/icon";
import { Image } from "@/shared/components/ui/image";
import { Text } from "@/shared/components/ui/text";
import { useOpenLink } from "@/shared/hooks/useOpenLink";
import { formatShortDate } from "@/shared/lib/date";
import { cn } from "@/shared/lib/utils";
import type { Resource } from "@/shared/models/resource";

const META_ICON_SIZE = 16;

export type ResourceCardVariant = "full" | "compact";

export function ResourceCard({ resource, variant = "full" }: { resource: Resource; variant?: ResourceCardVariant }) {
  const openLink = useOpenLink();

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={resource.judul} onPress={() => openLink(resource.youtubeUrl)}>
      <Card className={cn("flex-row items-center gap-3 px-3 py-3", variant === "compact" && "w-56")}>
        <Image source={{ uri: resource.thumbnailUrl }} className="h-16 w-16 rounded-sm" />
        <View className="flex-1 gap-1">
          <Text numberOfLines={2} className="font-nunito-bold text-base">
            {resource.judul}
          </Text>
          <View className="flex-row items-center gap-1">
            <Icon as={CirclePlay} size={META_ICON_SIZE} className="text-text-secondary" />
            <Text className="text-xs text-text-secondary">{formatShortDate(resource.tanggal)}</Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}
