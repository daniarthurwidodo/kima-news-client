import { View } from "react-native";
import { Text } from "@/shared/components/ui/text";

export function EmptyView({ message }: { message: string }) {
  return (
    <View className="flex-1 items-center justify-center p-4">
      <Text className="text-center text-sm text-muted-foreground">{message}</Text>
    </View>
  );
}
