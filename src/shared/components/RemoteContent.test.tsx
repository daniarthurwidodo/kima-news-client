import { fireEvent, render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import type { RemoteData } from "@/shared/hooks/useRemoteData";
import { RemoteContent } from "./RemoteContent";

jest.mock("expo-router", () => ({ useRouter: () => ({ replace: jest.fn() }) }));

const reload = jest.fn();

async function renderRemote(state: Partial<RemoteData<string>>) {
  const remote = { isLoading: false, errorMessage: null, isUnavailable: false, reload, ...state };
  await render(<RemoteContent remote={remote}>{(data) => <Text>data: {data}</Text>}</RemoteContent>);
}

describe("RemoteContent", () => {
  it("shows a spinner before the first answer", async () => {
    await renderRemote({ isLoading: true });
    expect(screen.getByLabelText("Memuat")).toBeOnTheScreen();
  });

  it("renders the data, also while reloading", async () => {
    await renderRemote({ data: "isi", isLoading: true });
    expect(screen.getByText("data: isi")).toBeOnTheScreen();
  });

  it("offers a retry on an error", async () => {
    await renderRemote({ errorMessage: "Gagal" });
    await fireEvent.press(screen.getByRole("button", { name: "Coba lagi" }));

    expect(screen.getByText("Gagal")).toBeOnTheScreen();
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("says the feature is unavailable", async () => {
    await renderRemote({ isUnavailable: true, data: "lama" });
    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByText("data: lama")).toBeNull();
  });
});
