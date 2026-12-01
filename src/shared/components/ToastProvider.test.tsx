import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { AccessibilityInfo, Pressable, Text } from "react-native";
import { useToast } from "@/shared/hooks/useToast";
import { ToastProvider } from "./ToastProvider";

function Trigger({ message }: { message: string }) {
  const showToast = useToast();
  return (
    <Pressable onPress={() => showToast(message)}>
      <Text>tampilkan {message}</Text>
    </Pressable>
  );
}

async function renderTriggers() {
  await render(
    <ToastProvider>
      <Trigger message="satu" />
      <Trigger message="dua" />
    </ToastProvider>,
  );
}

describe("ToastProvider", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(AccessibilityInfo, "announceForAccessibility").mockImplementation(() => {});
  });
  afterEach(() => jest.useRealTimers());

  it("shows and announces a message, then hides it after 3 seconds", async () => {
    await renderTriggers();
    await fireEvent.press(screen.getByText("tampilkan satu"));

    expect(screen.getByText("satu")).toBeOnTheScreen();
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith("satu");
    await act(async () => jest.advanceTimersByTime(3000));
    expect(screen.queryByText("satu")).toBeNull();
  });

  it("gives a newer message its full time", async () => {
    await renderTriggers();
    await fireEvent.press(screen.getByText("tampilkan satu"));
    await act(async () => jest.advanceTimersByTime(2000));
    await fireEvent.press(screen.getByText("tampilkan dua"));
    await act(async () => jest.advanceTimersByTime(2000));

    expect(screen.queryByText("satu")).toBeNull();
    expect(screen.getByText("dua")).toBeOnTheScreen();
  });
});
