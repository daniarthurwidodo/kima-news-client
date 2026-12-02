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
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { ToastProvider } from "@/shared/components/ToastProvider";
import { FeatureFlagsProvider } from "@/shared/hooks/FeatureFlagsProvider";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [areFontsLoaded, fontError] = useFonts({
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });

  // A font that fails to load falls back to the system font instead of blocking the app.
  const isReady = areFontsLoaded || Boolean(fontError);

  useEffect(() => {
    if (isReady) SplashScreen.hide();
  }, [isReady]);

  if (!isReady) return null;

  return (
    <>
      <FeatureFlagsProvider>
        <ToastProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </ToastProvider>
        <PortalHost />
      </FeatureFlagsProvider>
      <StatusBar style="light" />
    </>
  );
}
