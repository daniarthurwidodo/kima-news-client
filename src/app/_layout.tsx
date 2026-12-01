import "../../global.css";
import {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/nunito";
import { PortalHost } from "@rn-primitives/portal";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  const [areFontsLoaded, fontError] = useFonts({
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });

  // A font that fails to load falls back to the system font instead of blocking the app.
  if (!areFontsLoaded && !fontError) return null;

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <PortalHost />
      <StatusBar style="dark" />
    </>
  );
}
