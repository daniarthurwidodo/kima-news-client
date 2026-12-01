import { render } from "@testing-library/react-native";
import { useFonts } from "@expo-google-fonts/nunito";
import * as SplashScreen from "expo-splash-screen";
import RootLayout from "@/app/_layout";

jest.mock("expo-splash-screen", () => ({ preventAutoHideAsync: jest.fn(async () => true), hide: jest.fn() }));
jest.mock("@expo-google-fonts/nunito", () => ({ useFonts: jest.fn() }));
jest.mock("expo-router", () => ({ Stack: () => null }));
jest.mock("@/shared/hooks/FeatureFlagsProvider", () => ({
  FeatureFlagsProvider: ({ children }: { children: React.ReactNode }) => children,
}));

const fontsState = (isLoaded: boolean, error: Error | null = null) => jest.mocked(useFonts).mockReturnValue([isLoaded, error]);

describe("root layout splash screen", () => {
  beforeEach(() => jest.mocked(SplashScreen.hide).mockClear());

  it("keeps the splash screen up from app start", () => {
    expect(SplashScreen.preventAutoHideAsync).toHaveBeenCalled();
  });

  it("keeps the splash screen up while fonts load", async () => {
    fontsState(false);
    await render(<RootLayout />);
    expect(SplashScreen.hide).not.toHaveBeenCalled();
  });

  it("hides the splash screen once fonts load", async () => {
    fontsState(true);
    await render(<RootLayout />);
    expect(SplashScreen.hide).toHaveBeenCalledTimes(1);
  });

  it("hides the splash screen when fonts fail to load", async () => {
    fontsState(false, new Error("font failed"));
    await render(<RootLayout />);
    expect(SplashScreen.hide).toHaveBeenCalledTimes(1);
  });
});
