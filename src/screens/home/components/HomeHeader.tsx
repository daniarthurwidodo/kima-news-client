import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text } from "@/shared/components/ui/text";
import { formatLongDate, todayInAppZone } from "@/shared/lib/date";

const APP_NAME = "Kima News";

export function HomeHeader() {
  return (
    <SafeAreaView edges={["top"]} className="bg-background">
      <View className="gap-0.5 px-4 pb-2 pt-3">
        <Text className="font-nunito-extrabold text-2xl text-foreground">{APP_NAME}</Text>
        <Text className="font-nunito-semibold text-xs text-muted-foreground">{formatLongDate(todayInAppZone())}</Text>
      </View>
    </SafeAreaView>
  );
}
