import { ActivityIndicator, View } from "react-native";

export function LoadingView() {
  return (
    <View className="flex-1 items-center justify-center">
      <ActivityIndicator accessibilityLabel="Memuat" className="text-primary" />
    </View>
  );
}
