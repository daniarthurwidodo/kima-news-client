import { fireEvent, screen, waitFor } from "@testing-library/react-native";
import { Linking } from "react-native";
import { fetchResources } from "@/shared/data/resourcesApi";
import type { Resource } from "@/shared/models/resource";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { ResourcesScreen } from "./ResourcesScreen";

let mockParams: Record<string, string> = {};
jest.mock("expo-router", () => ({
  useLocalSearchParams: () => mockParams,
  useRouter: () => ({ replace: jest.fn(), push: jest.fn(), canGoBack: () => false, back: jest.fn() }),
}));
jest.mock("@/shared/data/resourcesApi", () => ({ fetchResources: jest.fn() }));

function resource(id: number, type: Resource["type"]): Resource {
  return {
    id: String(id), type, judul: `${type === "warta" ? "Warta" : "Kotbah"} ${id}`, tanggal: "2026-12-01",
    youtubeUrl: `https://youtu.be/video${id}`, thumbnailUrl: `https://i.ytimg.com/vi/video${id}/hqdefault.jpg`,
  };
}

describe("ResourcesScreen", () => {
  afterEach(() => jest.restoreAllMocks());

  beforeEach(() => {
    jest.clearAllMocks();
    mockParams = {};
    jest.mocked(fetchResources).mockImplementation(async ({ type }) => ({ items: [resource(1, type)], total: 1 }));
  });


  it("opens on Warta and asks only for warta", async () => {
    await renderWithFlags(ResourcesScreen);

    expect(screen.getByRole("heading", { name: "Resources" })).toBeOnTheScreen();
    expect(await screen.findByText("Warta 1")).toBeOnTheScreen();
    expect(fetchResources).toHaveBeenCalledWith({ type: "warta", query: "", page: 1, pageSize: 20 });
  });

  it("opens on the tab named by the type param", async () => {
    mockParams = { type: "kotbah" };
    await renderWithFlags(ResourcesScreen);

    expect(await screen.findByText("Kotbah 1")).toBeOnTheScreen();
    expect(fetchResources).toHaveBeenCalledWith({ type: "kotbah", query: "", page: 1, pageSize: 20 });
  });

  it("switches tabs", async () => {
    await renderWithFlags(ResourcesScreen);
    await screen.findByText("Warta 1");

    fireEvent.press(screen.getByText("Kotbah"));

    expect(await screen.findByText("Kotbah 1")).toBeOnTheScreen();
    expect(fetchResources).toHaveBeenLastCalledWith({ type: "kotbah", query: "", page: 1, pageSize: 20 });
  });

  it("filters after the typing pauses (AC-2)", async () => {
    await renderWithFlags(ResourcesScreen);
    await screen.findByText("Warta 1");

    fireEvent.changeText(screen.getByLabelText("Cari warta"), "natal");
    expect(fetchResources).toHaveBeenCalledTimes(1);

    await waitFor(() =>
      expect(fetchResources).toHaveBeenLastCalledWith({ type: "warta", query: "natal", page: 1, pageSize: 20 }),
    );
  });

  it("opens the video when a card is tapped", async () => {
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await renderWithFlags(ResourcesScreen);
    await screen.findByText("Warta 1");

    await fireEvent.press(screen.getByRole("button", { name: "Warta 1" }));

    expect(open).toHaveBeenCalledWith("https://youtu.be/video1");
  });

  it("says it is unavailable when disabled", async () => {
    await renderWithFlags(ResourcesScreen, { resources: false });

    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: "Resources" })).toBeNull();
    expect(fetchResources).not.toHaveBeenCalled();
  });
});
