import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "../theme";

export function ErrorView({ message }: { message: string }) {
  return (
    <View style={styles.center}>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.lg },
  message: { color: colors.error, textAlign: "center" },
});
