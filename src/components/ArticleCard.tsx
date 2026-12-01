import { StyleSheet, Text, View } from "react-native";
import { Article } from "../types/article";
import { colors, fontSizes, spacing } from "../theme";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{article.title}</Text>
      <Text style={styles.summary}>{article.summary}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { paddingVertical: spacing.md, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.border },
  title: { fontSize: fontSizes.title, fontWeight: "600", color: colors.text, marginBottom: spacing.sm },
  summary: { fontSize: fontSizes.body, color: colors.text },
});
