import type { ReactNode } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FILL = { flex: 1 };

export function ScreenContainer({ children }: { children: ReactNode }) {
  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={["top"]} style={FILL}>
        <View className="flex-1 gap-3 p-4">{children}</View>
      </SafeAreaView>
    </View>
  );
}
