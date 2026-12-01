import { fireEvent, render, screen } from "@testing-library/react-native";
import { FeatureUnavailableView } from "./FeatureUnavailableView";

const mockReplace = jest.fn();
jest.mock("expo-router", () => ({ useRouter: () => ({ replace: mockReplace }) }));

describe("FeatureUnavailableView", () => {
  it("goes back to Home", async () => {
    await render(<FeatureUnavailableView />);
    await fireEvent.press(screen.getByRole("button", { name: "Kembali ke Home" }));
    expect(mockReplace).toHaveBeenCalledWith("/");
  });
});
