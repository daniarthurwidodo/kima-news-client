import { screen } from "@testing-library/react-native";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { ResourcesScreen } from "./ResourcesScreen";

jest.mock("expo-router", () => ({ useRouter: () => ({ replace: jest.fn() }) }));

describe("ResourcesScreen", () => {
  it("shows its title", async () => {
    await renderWithFlags(ResourcesScreen);
    expect(screen.getByRole("heading", { name: "Resources" })).toBeOnTheScreen();
  });

  it("says it is unavailable when disabled", async () => {
    await renderWithFlags(ResourcesScreen, { resources: false });
    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: "Resources" })).toBeNull();
  });
});
