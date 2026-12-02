import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking } from "react-native";
import { ResourceCard } from "./ResourceCard";

const RESOURCE = {
  id: "1", type: "kotbah" as const, judul: "Kotbah Natal", tanggal: "2026-12-01",
  youtubeUrl: "https://youtu.be/abc123XYZ_-", thumbnailUrl: "https://i.ytimg.com/vi/abc123XYZ_-/hqdefault.jpg",
};

describe("ResourceCard", () => {
  afterEach(() => jest.restoreAllMocks());

  it("shows the title and the Indonesian date", async () => {
    await render(<ResourceCard resource={RESOURCE} />);

    expect(screen.getByText("Kotbah Natal")).toBeOnTheScreen();
    expect(screen.getByText("1 Des 2026")).toBeOnTheScreen();
  });

  it("opens YouTube when tapped", async () => {
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<ResourceCard resource={RESOURCE} variant="compact" />);

    await fireEvent.press(screen.getByRole("button", { name: "Kotbah Natal" }));

    expect(open).toHaveBeenCalledWith("https://youtu.be/abc123XYZ_-");
  });

  it("shows a placeholder when the thumbnail is empty", async () => {
    await render(<ResourceCard resource={{ ...RESOURCE, thumbnailUrl: "" }} />);

    expect(screen.getByTestId("resource-placeholder")).toBeOnTheScreen();
  });
});
