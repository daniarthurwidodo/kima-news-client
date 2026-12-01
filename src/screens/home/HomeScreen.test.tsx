import { screen } from "@testing-library/react-native";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { HomeScreen } from "./HomeScreen";

describe("HomeScreen", () => {
  it("shows its title", async () => {
    await renderWithFlags(HomeScreen);
    expect(screen.getByRole("heading", { name: "Home" })).toBeOnTheScreen();
  });

  it("says there is no content when all of it is off", async () => {
    await renderWithFlags(HomeScreen, { renungan: false, resources: false });
    expect(screen.getByRole("heading", { name: "Home" })).toBeOnTheScreen();
    expect(screen.getByText("Belum ada konten")).toBeOnTheScreen();
  });

  it("keeps its content while one section is on", async () => {
    await renderWithFlags(HomeScreen, { resources: false });
    expect(screen.queryByText("Belum ada konten")).toBeNull();
  });
});
