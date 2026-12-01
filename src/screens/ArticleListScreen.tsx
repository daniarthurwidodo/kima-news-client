import { FlatList, StyleSheet, Text, View } from "react-native";
import { ArticleCard } from "../components/ArticleCard";
import { ErrorView } from "../components/ErrorView";
import { LoadingView } from "../components/LoadingView";
import { useArticles } from "../hooks/useArticles";
import { colors, fontSizes, spacing } from "../theme";

const TOP_INSET = 48;

export function ArticleListScreen() {
  const { articles, isLoading, errorMessage } = useArticles();

  if (isLoading) return <LoadingView />;
  if (errorMessage) return <ErrorView message={errorMessage} />;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Kima News</Text>
      <FlatList
        data={articles}
        keyExtractor={(article) => article.id}
        renderItem={({ item }) => <ArticleCard article={item} />}
        ListEmptyComponent={<Text>No articles yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: TOP_INSET, paddingHorizontal: spacing.lg },
  header: { fontSize: fontSizes.header, fontWeight: "700", color: colors.text, marginBottom: spacing.lg },
});
