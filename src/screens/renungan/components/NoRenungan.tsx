import { View } from "react-native";
import { Button } from "@/shared/components/ui/button";
import { Text } from "@/shared/components/ui/text";

export function NoRenungan({ message, onOpenCalendar }: { message: string; onOpenCalendar: () => void }) {
  return (
    <View className="flex-1 items-center justify-center gap-4">
      <Text className="text-center text-sm text-muted-foreground">{message}</Text>
      <Button className="h-12" onPress={onOpenCalendar}>
        <Text>Buka kalender</Text>
      </Button>
    </View>
  );
}
