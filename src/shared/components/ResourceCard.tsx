import { CirclePlay } from "lucide-react-native";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { Icon } from "@/shared/components/ui/icon";
import { Image } from "@/shared/components/ui/image";
import { Text } from "@/shared/components/ui/text";
import { useOpenLink } from "@/shared/hooks/useOpenLink";
import { formatShortDate } from "@/shared/lib/date";
import { cn } from "@/shared/lib/utils";
import type { Resource } from "@/shared/models/resource";

const ROW_THUMBNAIL_SIZE = 56;
const RAIL_COVER_SIZE = 160;
const RAIL_WIDTH = "w-40";
const FALLBACK_ICON_RATIO = 3;

export type ResourceCardVariant = "full" | "compact";

type CoverProps = { uri: string; size: number; rounded: string };

// Empty or unreachable thumbnail shows a muted tile instead of a blank hole.
function Cover({ uri, size, rounded }: CoverProps) {
  const [hasFailed, setHasFailed] = useState(false);
  const style = { width: size, height: size };

  if (!uri || hasFailed) {
    return (
      <View testID="resource-placeholder" className={cn("items-center justify-center bg-muted", rounded)} style={style}>
        <Icon as={CirclePlay} size={Math.round(size / FALLBACK_ICON_RATIO)} className="text-muted-foreground" />
      </View>
    );
  }

  // shortcut: className alone does not size a remote Image on Android here, style is required
  return <Image source={{ uri }} className={cn("bg-muted", rounded)} style={style} onError={() => setHasFailed(true)} />;
}

function Meta({ resource, iconSize }: { resource: Resource; iconSize: number }) {
  return (
    <View className="flex-row items-center gap-1">
      <Icon as={CirclePlay} size={iconSize} className="text-text-secondary" />
      <Text className="text-xs text-text-secondary">{formatShortDate(resource.tanggal)}</Text>
    </View>
  );
}

export function ResourceCard({ resource, variant = "full" }: { resource: Resource; variant?: ResourceCardVariant }) {
  const openLink = useOpenLink();
  const open = () => openLink(resource.youtubeUrl);

  if (variant === "compact") {
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={resource.judul} onPress={open}>
        <View className={`${RAIL_WIDTH} gap-1.5`}>
          <Cover uri={resource.thumbnailUrl} size={RAIL_COVER_SIZE} rounded="rounded-md" />
          <Text numberOfLines={2} className="font-nunito-bold text-sm">
            {resource.judul}
          </Text>
          <Meta resource={resource} iconSize={12} />
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={resource.judul} onPress={open}
      className="flex-row items-center gap-3">
      <Cover uri={resource.thumbnailUrl} size={ROW_THUMBNAIL_SIZE} rounded="rounded-md" />
      <View className="flex-1 gap-0.5">
        <Text numberOfLines={1} className="font-nunito-bold text-base">
          {resource.judul}
        </Text>
        <Meta resource={resource} iconSize={12} />
      </View>
    </Pressable>
  );
}
