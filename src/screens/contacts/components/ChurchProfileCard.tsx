import { Camera, CirclePlay, Globe, MapPin, MessageCircle, ThumbsUp, type LucideIcon } from "lucide-react-native";
import { Pressable, View } from "react-native";
import type { ChurchProfile } from "@/screens/contacts/models/churchProfile";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { Icon } from "@/shared/components/ui/icon";
import { Image } from "@/shared/components/ui/image";
import { Text } from "@/shared/components/ui/text";
import { useOpenLink } from "@/shared/hooks/useOpenLink";
import { resolveImageUrl } from "@/shared/lib/imageUrl";
import { whatsAppUrl } from "@/shared/lib/phone";

const LINK_ICON_SIZE = 22;
const ADDRESS_ICON_SIZE = 16;
const MAPS_LABEL = "Buka alamat di Google Maps";

type LinkButton = { label: string; icon: LucideIcon; url: string };
type LinkSource = { label: string; icon: LucideIcon; urlOf: (profile: ChurchProfile) => string | null };

// lucide has no brand logos, so each network gets the closest generic icon.
const LINK_SOURCES: LinkSource[] = [
  { label: "Buka YouTube", icon: CirclePlay, urlOf: (profile) => profile.youtubeUrl },
  { label: "Buka Instagram", icon: Camera, urlOf: (profile) => profile.instagramUrl },
  { label: "Buka Facebook", icon: ThumbsUp, urlOf: (profile) => profile.facebookUrl },
  { label: "Buka website", icon: Globe, urlOf: (profile) => profile.websiteUrl },
  {
    label: "WhatsApp gereja",
    icon: MessageCircle,
    urlOf: (profile) => (profile.whatsappNumber ? whatsAppUrl(profile.whatsappNumber) : null),
  },
];

function linkButtonsOf(profile: ChurchProfile): LinkButton[] {
  return LINK_SOURCES.flatMap(({ label, icon, urlOf }) => {
    const url = urlOf(profile);
    return url ? [{ label, icon, url }] : [];
  });
}

function AddressLine({ address, mapsUrl }: { address: string; mapsUrl: string | null }) {
  const openLink = useOpenLink();
  const line = (
    <View className="flex-row items-start gap-1">
      <Icon as={MapPin} size={ADDRESS_ICON_SIZE} className="mt-0.5 text-text-secondary" />
      <Text className="flex-1 text-sm text-text-secondary">{address}</Text>
    </View>
  );
  if (!mapsUrl) return line;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={MAPS_LABEL} onPress={() => openLink(mapsUrl)}>
      {line}
    </Pressable>
  );
}

// 44×44 tap target (style guide: icon-only buttons). sm: too, or the kit's icon size shrinks it on tablets.
function LinkRow({ links }: { links: LinkButton[] }) {
  const openLink = useOpenLink();
  return (
    <View testID="church-links" className="flex-row flex-wrap gap-1">
      {links.map(({ label, icon, url }) => (
        <Button key={label} variant="ghost" size="icon" className="h-11 w-11 sm:h-11 sm:w-11" accessibilityLabel={label}
          onPress={() => openLink(url)}>
          <Icon as={icon} size={LINK_ICON_SIZE} className="text-brand-strong" />
        </Button>
      ))}
    </View>
  );
}

export function ChurchProfileCard({ profile }: { profile: ChurchProfile }) {
  const links = linkButtonsOf(profile);
  return (
    <Card className="gap-3 px-4 py-4">
      <View className="flex-row items-center gap-3">
        {profile.logoUrl && (
          <Image testID="church-logo" source={{ uri: resolveImageUrl(profile.logoUrl) }} accessibilityLabel="Logo gereja"
            className="h-16 w-16 rounded-md" />
        )}
        <View className="flex-1 gap-1">
          <Text className="font-nunito-bold text-base">{profile.name}</Text>
          {profile.address && <AddressLine address={profile.address} mapsUrl={profile.mapsUrl} />}
        </View>
      </View>
      {links.length > 0 && <LinkRow links={links} />}
    </Card>
  );
}
