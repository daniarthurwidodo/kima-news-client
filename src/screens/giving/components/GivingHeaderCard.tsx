import { View } from "react-native";
import { Text } from "@/shared/components/ui/text";

const TAGLINE = "Memberi dari hati";
const SUBTITLE = "Pilih jenis persembahan, lalu transfer ke rekening di bawah ini.";

export function GivingHeaderCard() {
  return (
    <View className="gap-1 rounded-md bg-primary p-4">
      <Text className="font-nunito-extrabold text-2xl text-primary-foreground">{TAGLINE}</Text>
      <Text className="text-sm text-primary-foreground">{SUBTITLE}</Text>
    </View>
  );
}
