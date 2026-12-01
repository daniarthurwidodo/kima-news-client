import { View } from "react-native";
import { Text } from "@/shared/components/ui/text";
import { formatLongDate, todayInAppZone } from "@/shared/lib/date";

const APP_NAME = "Kima News";

export function HomeHeader() {
  return (
    <View className="gap-1 rounded-md bg-primary p-4">
      <Text className="font-nunito-extrabold text-2xl text-primary-foreground">{APP_NAME}</Text>
      <Text className="text-sm text-primary-foreground">{formatLongDate(todayInAppZone())}</Text>
    </View>
  );
}
