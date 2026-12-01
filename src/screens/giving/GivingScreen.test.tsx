import { screen } from "@testing-library/react-native";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { GivingScreen } from "./GivingScreen";

jest.mock("expo-router", () => ({ useRouter: () => ({ replace: jest.fn() }) }));

describe("GivingScreen", () => {
  it("shows its title", async () => {
    await renderWithFlags(GivingScreen);
    expect(screen.getByRole("heading", { name: "Giving" })).toBeOnTheScreen();
  });

  it("says it is unavailable when disabled", async () => {
    await renderWithFlags(GivingScreen, { persembahan: false });
    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: "Giving" })).toBeNull();
  });
});
