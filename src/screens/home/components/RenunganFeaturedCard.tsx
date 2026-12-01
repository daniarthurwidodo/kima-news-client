import { useRouter } from "expo-router";
import { Pressable } from "react-native";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Text } from "@/shared/components/ui/text";
import type { Renungan } from "@/shared/models/renungan";

const RENUNGAN_PATH = "/renungan";
const CARD_TITLE = "Renungan Hari Ini";
const NONE_TODAY_MESSAGE = "Renungan hari ini belum tersedia";
const OPEN_CALENDAR_LABEL = "Buka kalender";

export function RenunganFeaturedCard({ renungan }: { renungan: Renungan | null }) {
  const router = useRouter();
  const openRenungan = () => router.push(RENUNGAN_PATH);

  if (!renungan) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{CARD_TITLE}</CardTitle>
        </CardHeader>
        <CardContent className="gap-3">
          <Text className="text-sm text-muted-foreground">{NONE_TODAY_MESSAGE}</Text>
          <Button className="h-12 w-full" onPress={openRenungan}>
            <Text>{OPEN_CALENDAR_LABEL}</Text>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={CARD_TITLE} onPress={openRenungan}>
      <Card className="bg-highlight">
        <CardHeader>
          <CardTitle>{CARD_TITLE}</CardTitle>
        </CardHeader>
        <CardContent className="gap-1">
          <Text className="font-nunito-bold text-lg">{renungan.judul}</Text>
          <Text className="text-sm">{renungan.ayat}</Text>
        </CardContent>
      </Card>
    </Pressable>
  );
}
