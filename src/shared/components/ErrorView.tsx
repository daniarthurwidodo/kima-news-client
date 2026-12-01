import { View } from "react-native";
import { Button } from "@/shared/components/ui/button";
import { Text } from "@/shared/components/ui/text";

export function ErrorView({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View className="flex-1 items-center justify-center gap-4 p-4">
      <Text className="text-center text-sm text-destructive">{message}</Text>
      {onRetry && (
        <Button className="h-12" onPress={onRetry}>
          <Text>Coba lagi</Text>
        </Button>
      )}
    </View>
  );
}
