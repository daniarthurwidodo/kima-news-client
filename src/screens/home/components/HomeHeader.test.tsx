import { screen } from "@testing-library/react-native";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { HomeHeader } from "./HomeHeader";

describe("HomeHeader", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("shows the app name and today's date in Indonesian", async () => {
    jest.setSystemTime(new Date("2026-12-01T03:00:00Z"));
    await renderWithFlags(HomeHeader);

    expect(screen.getByText("Kima News")).toBeOnTheScreen();
    expect(screen.getByText("Selasa, 1 Desember 2026")).toBeOnTheScreen();
  });

  it("uses the Jakarta date just after midnight WIB", async () => {
    jest.setSystemTime(new Date("2026-11-30T17:30:00Z"));
    await renderWithFlags(HomeHeader);

    expect(screen.getByText("Selasa, 1 Desember 2026")).toBeOnTheScreen();
  });
});
