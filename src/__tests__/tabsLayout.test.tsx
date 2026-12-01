import { act, renderRouter, screen, waitFor } from "expo-router/testing-library";
import { AppState, Text } from "react-native";
import TabsLayout from "@/app/(tabs)/_layout";
import { FeatureGate } from "@/shared/components/FeatureGate";
import { fetchFeatureFlags } from "@/shared/data/featureFlagsApi";
import { FeatureFlagsProvider } from "@/shared/hooks/FeatureFlagsProvider";
import { TAB_FEATURES } from "@/shared/models/featureFlag";

jest.mock("@/shared/data/featureFlagsApi", () => ({ fetchFeatureFlags: jest.fn() }));
jest.mock("@/shared/data/featureFlagsCache", () => ({
  readCachedFlags: jest.fn(async () => null),
  writeCachedFlags: jest.fn(),
}));

const TAB_LABELS = /^(Home|Community|Giving|Resources|Contacts)$/;
const EmptyScreen = () => null;
const GatedScreen = () => (
  <FeatureGate anyOf={TAB_FEATURES.giving}>
    <Text>isi layar</Text>
  </FeatureGate>
);
const ROUTES = {
  "(tabs)/_layout": TabsLayout,
  "(tabs)/index": EmptyScreen,
  "(tabs)/community": EmptyScreen,
  "(tabs)/giving": GatedScreen,
  "(tabs)/resources": EmptyScreen,
  "(tabs)/contacts": EmptyScreen,
};
let changeAppState: (state: string) => void = () => {};

const serverFlags = (flags: Record<string, boolean>) => jest.mocked(fetchFeatureFlags).mockResolvedValue(flags);
const tabLabels = () =>
  screen.getAllByText(TAB_LABELS).map((label) => label.props.children).filter((text, index, all) => all.indexOf(text) === index);

async function openApp(initialUrl = "/") {
  await renderRouter(ROUTES, { initialUrl, wrapper: FeatureFlagsProvider });
}

describe("tabs layout", () => {
  beforeEach(() => {
    jest.spyOn(AppState, "addEventListener").mockImplementation((_type, listener) => {
      changeAppState = listener as (state: string) => void;
      return { remove: jest.fn() } as unknown as ReturnType<typeof AppState.addEventListener>;
    });
  });

  it("shows the five tabs in order when every feature is on", async () => {
    serverFlags({});
    await openApp();
    await waitFor(() => expect(tabLabels()).toEqual(["Home", "Community", "Giving", "Resources", "Contacts"]));
  });

  it("hides the tabs of disabled features and never hides Home", async () => {
    serverFlags({ persembahan: false, resources: false, contacts: false, komsel: false, renungan: false });
    await openApp();
    await waitFor(() => expect(tabLabels()).toEqual(["Home", "Community"]));
  });

  it("hides Community only when both of its features are off", async () => {
    serverFlags({ komsel: false, prayer_request: false });
    await openApp();
    await waitFor(() => expect(tabLabels()).toEqual(["Home", "Giving", "Resources", "Contacts"]));
  });

  it("returns to Home when the open tab gets disabled", async () => {
    serverFlags({});
    await openApp("/giving");
    await waitFor(() => expect(screen).toHavePathname("/giving"));

    serverFlags({ persembahan: false });
    await act(async () => changeAppState("active"));

    await waitFor(() => expect(screen).toHavePathname("/"));
  });

  it("explains a link to a disabled screen instead of showing it", async () => {
    serverFlags({ persembahan: false });
    await openApp("/giving");

    expect(await screen.findByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen).toHavePathname("/giving");
  });
});
