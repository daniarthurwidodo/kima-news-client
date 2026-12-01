import { screen } from "@testing-library/react-native";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { CommunityScreen } from "./CommunityScreen";

jest.mock("expo-router", () => ({ useRouter: () => ({ replace: jest.fn() }) }));

describe("CommunityScreen", () => {
  it("shows its title", async () => {
    await renderWithFlags(CommunityScreen);
    expect(screen.getByRole("heading", { name: "Community" })).toBeOnTheScreen();
  });

  it("says it is unavailable when disabled", async () => {
    await renderWithFlags(CommunityScreen, { komsel: false, prayer_request: false });
    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: "Community" })).toBeNull();
  });

  it("stays while one of its features is on", async () => {
    await renderWithFlags(CommunityScreen, { komsel: false });
    expect(screen.queryByText("Fitur ini sedang tidak tersedia")).toBeNull();
  });
});
