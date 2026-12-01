import { fireEvent, render, screen } from "@testing-library/react-native";
import { EmptyView } from "./EmptyView";
import { ErrorView } from "./ErrorView";
import { ListCard } from "./ListCard";
import { PlaceholderScreen } from "./PlaceholderScreen";
import { SearchBar } from "./SearchBar";
import { Text } from "./ui/text";

describe("shared components", () => {
  it("ErrorView shows the message and retries", async () => {
    const onRetry = jest.fn();
    await render(<ErrorView message="HTTP 500" onRetry={onRetry} />);

    await fireEvent.press(screen.getByRole("button", { name: "Coba lagi" }));
    expect(screen.getByText("HTTP 500")).toBeOnTheScreen();
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("ErrorView hides the button without a retry handler", async () => {
    await render(<ErrorView message="HTTP 500" />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("EmptyView shows its message", async () => {
    await render(<EmptyView message="Belum ada kontak" />);
    expect(screen.getByText("Belum ada kontak")).toBeOnTheScreen();
  });

  it("SearchBar reports typing", async () => {
    const onChangeText = jest.fn();
    await render(<SearchBar value="" onChangeText={onChangeText} placeholder="Cari warta" />);

    await fireEvent.changeText(screen.getByLabelText("Cari warta"), "natal");
    expect(onChangeText).toHaveBeenCalledWith("natal");
  });

  it("ListCard shows title and children and is pressable", async () => {
    const onPress = jest.fn();
    await render(<ListCard title="Komsel Barat" onPress={onPress} />);

    await fireEvent.press(screen.getByText("Komsel Barat"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("ListCard puts an optional leading element before the title", async () => {
    await render(<ListCard title="Budi" leading={<Text testID="leading">B</Text>} />);

    expect(screen.getByTestId("leading")).toBeOnTheScreen();
    expect(screen.getByText("Budi")).toBeOnTheScreen();
  });

  it("PlaceholderScreen names the tab", async () => {
    await render(<PlaceholderScreen title="Giving" />);
    expect(screen.getByText("Giving")).toBeOnTheScreen();
    expect(screen.getByText("Segera hadir.")).toBeOnTheScreen();
  });
});
