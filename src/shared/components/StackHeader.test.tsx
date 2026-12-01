import { fireEvent, render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import { StackHeader } from "./StackHeader";

const mockRouter = { back: jest.fn(), replace: jest.fn(), canGoBack: jest.fn() };
jest.mock("expo-router", () => ({ useRouter: () => mockRouter }));

describe("StackHeader", () => {
  beforeEach(() => jest.clearAllMocks());

  it("shows the title and its action", async () => {
    await render(<StackHeader title="Renungan" action={<Text>aksi</Text>} />);
    expect(screen.getByRole("heading", { name: "Renungan" })).toBeOnTheScreen();
    expect(screen.getByText("aksi")).toBeOnTheScreen();
  });

  it("goes back", async () => {
    mockRouter.canGoBack.mockReturnValue(true);
    await render(<StackHeader title="x" />);
    await fireEvent.press(screen.getByRole("button", { name: "Kembali" }));
    expect(mockRouter.back).toHaveBeenCalled();
  });

  it("goes Home when the screen was opened by a link", async () => {
    mockRouter.canGoBack.mockReturnValue(false);
    await render(<StackHeader title="x" />);
    await fireEvent.press(screen.getByRole("button", { name: "Kembali" }));
    expect(mockRouter.replace).toHaveBeenCalledWith("/");
    expect(mockRouter.back).not.toHaveBeenCalled();
  });
});
