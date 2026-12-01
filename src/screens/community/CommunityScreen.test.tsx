import { fireEvent, screen } from "@testing-library/react-native";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { CommunityScreen } from "./CommunityScreen";

const mockPush = jest.fn();
jest.mock("expo-router", () => ({ useRouter: () => ({ replace: jest.fn(), push: mockPush }) }));

describe("CommunityScreen", () => {
  beforeEach(() => jest.clearAllMocks());

  it("shows its title", async () => {
    await renderWithFlags(CommunityScreen);
    expect(screen.getByRole("heading", { name: "Community" })).toBeOnTheScreen();
  });

  it("shows the prayer request card and opens the form from it", async () => {
    await renderWithFlags(CommunityScreen);
    expect(screen.getByRole("heading", { name: "Kirim Prayer Request" })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole("button", { name: "Tulis permohonan" }));
    expect(mockPush).toHaveBeenCalledWith("/prayer-request");
  });

  it("hides the prayer request card while its flag is off and komsel is on", async () => {
    await renderWithFlags(CommunityScreen, { prayer_request: false });
    expect(screen.queryByRole("heading", { name: "Kirim Prayer Request" })).toBeNull();
    expect(screen.queryByText("Fitur ini sedang tidak tersedia")).toBeNull();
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
