import { useRouter } from "expo-router";
import { View } from "react-native";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Button } from "@/shared/components/ui/button";
import { Text } from "@/shared/components/ui/text";

export function FeatureUnavailableMessage() {
  const router = useRouter();
  return (
    <View className="flex-1 items-center justify-center gap-4">
      <Text className="text-center text-sm text-muted-foreground">Fitur ini sedang tidak tersedia</Text>
      <Button className="h-12" onPress={() => router.replace("/")}>
        <Text>Kembali ke Home</Text>
      </Button>
    </View>
  );
}

export function FeatureUnavailableView() {
  return (
    <ScreenContainer>
      <FeatureUnavailableMessage />
    </ScreenContainer>
  );
}
