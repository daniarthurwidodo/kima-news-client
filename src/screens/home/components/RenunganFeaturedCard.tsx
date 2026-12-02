import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";
import { Image } from "@/shared/components/ui/image";
import { Text } from "@/shared/components/ui/text";
import { resolveImageUrl } from "@/shared/lib/imageUrl";
import type { Renungan } from "@/shared/models/renungan";

const RENUNGAN_PATH = "/renungan";
const CARD_TITLE = "Renungan Hari Ini";
const NONE_TODAY_MESSAGE = "Renungan hari ini belum tersedia";
const OPEN_CALENDAR_LABEL = "Buka kalender";
// className alone does not size a remote Image on Android here, style is required
const IMAGE_STYLE = { width: "100%", aspectRatio: 16 / 9 } as const;

export function RenunganFeaturedCard({ renungan }: { renungan: Renungan | null }) {
  const router = useRouter();
  const openRenungan = () => router.push(RENUNGAN_PATH);

  if (!renungan) {
    return (
      <View className="gap-2 rounded-xl bg-card px-4 py-4">
        <Text className="font-nunito-semibold text-xs uppercase tracking-wider text-muted-foreground">
          {CARD_TITLE}
        </Text>
        <Text className="text-sm text-foreground">{NONE_TODAY_MESSAGE}</Text>
        <Pressable accessibilityRole="button" onPress={openRenungan} hitSlop={8}>
          <Text className="font-nunito-bold text-sm text-brand-strong">{OPEN_CALENDAR_LABEL}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={CARD_TITLE} onPress={openRenungan}>
      <View className="gap-3">
        {renungan.imageUrl && (
          <Image source={{ uri: resolveImageUrl(renungan.imageUrl) }} accessibilityLabel="Gambar renungan"
            resizeMode="cover" className="rounded-xl" style={IMAGE_STYLE} />
        )}
        <View className="gap-1">
          <Text className="font-nunito-semibold text-xs uppercase tracking-wider text-muted-foreground">
            {CARD_TITLE}
          </Text>
          <Text numberOfLines={2} className="font-nunito-extrabold text-xl leading-7 text-foreground">
            {renungan.judul}
          </Text>
          <Text className="text-sm text-muted-foreground">{renungan.ayat}</Text>
        </View>
      </View>
    </Pressable>
  );
}
