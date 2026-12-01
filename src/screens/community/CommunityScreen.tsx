import { useRouter } from "expo-router";
import { ScrollView } from "react-native";
import { FeatureGate } from "@/shared/components/FeatureGate";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Text } from "@/shared/components/ui/text";
import { useFeatureFlag } from "@/shared/hooks/useFeatureFlag";
import { FEATURE_FLAG, TAB_FEATURES } from "@/shared/models/featureFlag";
import { KomselSection } from "./components/KomselSection";

const PRAYER_REQUEST_PATH = "/prayer-request";

function PrayerRequestCard() {
  const router = useRouter();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Kirim Prayer Request</CardTitle>
        <CardDescription>Kirim permohonan doa tanpa nama.</CardDescription>
      </CardHeader>
      <CardContent>
        <Button className="h-12 w-full" onPress={() => router.push(PRAYER_REQUEST_PATH)}>
          <Text>Tulis permohonan</Text>
        </Button>
      </CardContent>
    </Card>
  );
}

function CommunityContent() {
  const isPrayerRequestOn = useFeatureFlag(FEATURE_FLAG.PRAYER_REQUEST);
  const isKomselOn = useFeatureFlag(FEATURE_FLAG.KOMSEL);
  return (
    <ScreenContainer>
      <Text role="heading" className="font-nunito-extrabold text-2xl">Community</Text>
      <ScrollView contentContainerClassName="gap-3 pb-6" keyboardShouldPersistTaps="handled">
        {isPrayerRequestOn && <PrayerRequestCard />}
        {isKomselOn && <KomselSection />}
      </ScrollView>
    </ScreenContainer>
  );
}

export function CommunityScreen() {
  return (
    <FeatureGate anyOf={TAB_FEATURES.community}>
      <CommunityContent />
    </FeatureGate>
  );
}
