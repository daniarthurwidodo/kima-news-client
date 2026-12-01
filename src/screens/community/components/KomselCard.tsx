import { MapPin, MessageCircle, Phone, UserRound, type LucideIcon } from "lucide-react-native";
import { Pressable, View } from "react-native";
import { ListCard } from "@/shared/components/ListCard";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Text } from "@/shared/components/ui/text";
import { useOpenLink } from "@/shared/hooks/useOpenLink";
import { telUrl, whatsAppUrl } from "@/shared/lib/phone";
import type { Komsel, KomselPic } from "@/screens/community/models/komsel";

const META_ICON_SIZE = 16;
const ACTION_ICON_SIZE = 22;
const GOOGLE_MAPS_SEARCH_URL = "https://www.google.com/maps/search/?api=1&query=";

const mapsSearchUrl = (location: string) => `${GOOGLE_MAPS_SEARCH_URL}${encodeURIComponent(location)}`;

type PicActionProps = { icon: LucideIcon; label: string; onPress: () => void };

function PicAction({ icon, label, onPress }: PicActionProps) {
  return (
    <Button variant="ghost" size="icon" accessibilityLabel={label} onPress={onPress}>
      <Icon as={icon} size={ACTION_ICON_SIZE} className="text-brand-strong" />
    </Button>
  );
}

function PicRow({ pic }: { pic: KomselPic }) {
  const openLink = useOpenLink();

  return (
    <View className="flex-row items-center gap-1">
      <Icon as={UserRound} size={META_ICON_SIZE} className="text-text-secondary" />
      <Text className="flex-1 text-xs text-text-secondary">{pic.name}</Text>
      <PicAction icon={Phone} label={`Telepon ${pic.name}`} onPress={() => openLink(telUrl(pic.mobileNumber))} />
      <PicAction icon={MessageCircle} label={`WhatsApp ${pic.name}`}
        onPress={() => openLink(whatsAppUrl(pic.mobileNumber))} />
    </View>
  );
}

function LocationRow({ location }: { location: string }) {
  const openLink = useOpenLink();

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Buka ${location} di Google Maps`}
      className="min-h-11 flex-row items-center gap-1" onPress={() => openLink(mapsSearchUrl(location))}>
      <Icon as={MapPin} size={META_ICON_SIZE} className="text-brand-strong" />
      <Text className="flex-1 text-xs text-brand-strong">{location}</Text>
    </Pressable>
  );
}

export function KomselCard({ komsel }: { komsel: Komsel }) {
  return (
    <ListCard title={komsel.name}>
      <Badge variant="secondary" className="self-start">
        <Text>{komsel.code}</Text>
      </Badge>
      {komsel.pic && <PicRow pic={komsel.pic} />}
      <LocationRow location={komsel.location} />
    </ListCard>
  );
}
