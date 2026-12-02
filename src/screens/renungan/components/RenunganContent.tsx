import { ScrollView } from "react-native";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Image } from "@/shared/components/ui/image";
import { Text } from "@/shared/components/ui/text";
import { formatLongDate } from "@/shared/lib/date";
import { resolveImageUrl } from "@/shared/lib/imageUrl";
import type { Renungan } from "@/shared/models/renungan";

// className alone does not size a remote Image on Android here, style is required
const IMAGE_STYLE = { width: "100%", aspectRatio: 16 / 9 } as const;

export function RenunganContent({ renungan }: { renungan: Renungan }) {
  const { date, judul, ayat, isiAyat, imageUrl, deskripsi } = renungan;
  return (
    <ScrollView contentContainerClassName="gap-3 pb-6">
      <Text className="font-nunito-semibold text-xs text-text-secondary">{formatLongDate(date)}</Text>
      <Text className="font-nunito-extrabold text-2xl">{judul}</Text>
      <Text className="font-nunito-bold text-base">{ayat}</Text>
      {imageUrl && (
        <Image source={{ uri: resolveImageUrl(imageUrl) }} accessibilityLabel="Gambar renungan" resizeMode="cover"
          className="rounded-md" style={IMAGE_STYLE} />
      )}
      <Card className="gap-0 bg-secondary py-4">
        <CardContent className="px-4">
          <Text className="text-sm italic">{isiAyat}</Text>
        </CardContent>
      </Card>
      <Text className="text-sm leading-6">{deskripsi}</Text>
    </ScrollView>
  );
}
