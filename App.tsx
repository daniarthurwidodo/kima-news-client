import { StatusBar } from 'expo-status-bar';
import { ArticleListScreen } from './src/screens/ArticleListScreen';

export default function App() {
  return (
    <>
      <ArticleListScreen />
      <StatusBar style="auto" />
    </>
  );
}
