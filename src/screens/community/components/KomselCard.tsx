import { MapPin, UserRound, type LucideIcon } from "lucide-react-native";
import { View } from "react-native";
import { ListCard } from "@/shared/components/ListCard";
import { Badge } from "@/shared/components/ui/badge";
import { Icon } from "@/shared/components/ui/icon";
import { Text } from "@/shared/components/ui/text";
import type { Komsel } from "@/screens/community/models/komsel";

const META_ICON_SIZE = 16;

function MetaLine({ icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <View className="flex-row items-center gap-1">
      <Icon as={icon} size={META_ICON_SIZE} className="text-text-secondary" />
      <Text className="flex-1 text-xs text-text-secondary">{text}</Text>
    </View>
  );
}

export function KomselCard({ komsel }: { komsel: Komsel }) {
  return (
    <ListCard title={komsel.name}>
      <Badge variant="secondary" className="self-start">
        <Text>{komsel.code}</Text>
      </Badge>
      <MetaLine icon={UserRound} text={komsel.pic} />
      <MetaLine icon={MapPin} text={komsel.location} />
    </ListCard>
  );
}
