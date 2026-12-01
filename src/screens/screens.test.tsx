import { fireEvent, render, screen } from "@testing-library/react-native";
import type { ComponentType } from "react";
import { FeatureFlagsContext } from "@/shared/hooks/featureFlagsContext";
import { DEFAULT_FLAGS, FeatureFlagMap } from "@/shared/models/featureFlag";
import { CommunityScreen } from "./community/CommunityScreen";
import { ContactsScreen } from "./contacts/ContactsScreen";
import { GivingScreen } from "./giving/GivingScreen";
import { HomeScreen } from "./home/HomeScreen";
import { ResourcesScreen } from "./resources/ResourcesScreen";

const mockReplace = jest.fn();
jest.mock("expo-router", () => ({ useRouter: () => ({ replace: mockReplace }) }));

const UNAVAILABLE = "Fitur ini sedang tidak tersedia";

async function renderWithFlags(Screen: ComponentType, overrides: Partial<FeatureFlagMap> = {}) {
  await render(
    <FeatureFlagsContext.Provider value={{ ...DEFAULT_FLAGS, ...overrides }}>
      <Screen />
    </FeatureFlagsContext.Provider>,
  );
}

describe("tab screens", () => {
  it.each([
    ["Home", HomeScreen],
    ["Community", CommunityScreen],
    ["Giving", GivingScreen],
    ["Resources", ResourcesScreen],
    ["Contacts", ContactsScreen],
  ])("%s shows its title", async (title, Screen) => {
    await renderWithFlags(Screen);
    expect(screen.getByRole("heading", { name: title })).toBeOnTheScreen();
  });

  it.each([
    ["Giving", GivingScreen, { persembahan: false }],
    ["Resources", ResourcesScreen, { resources: false }],
    ["Contacts", ContactsScreen, { contacts: false }],
    ["Community", CommunityScreen, { komsel: false, prayer_request: false }],
  ])("%s says it is unavailable when disabled", async (title, Screen, overrides) => {
    await renderWithFlags(Screen, overrides);
    expect(screen.getByText(UNAVAILABLE)).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: title })).toBeNull();
  });

  it("goes back to Home from the unavailable view", async () => {
    await renderWithFlags(GivingScreen, { persembahan: false });
    await fireEvent.press(screen.getByRole("button", { name: "Kembali ke Home" }));
    expect(mockReplace).toHaveBeenCalledWith("/");
  });

  it("Community stays while one of its features is on", async () => {
    await renderWithFlags(CommunityScreen, { komsel: false });
    expect(screen.queryByText(UNAVAILABLE)).toBeNull();
  });

  it("Home says there is no content when all of it is off", async () => {
    await renderWithFlags(HomeScreen, { renungan: false, resources: false });
    expect(screen.getByRole("heading", { name: "Home" })).toBeOnTheScreen();
    expect(screen.getByText("Belum ada konten")).toBeOnTheScreen();
  });

  it("Home keeps its content while one section is on", async () => {
    await renderWithFlags(HomeScreen, { resources: false });
    expect(screen.queryByText("Belum ada konten")).toBeNull();
  });
});
