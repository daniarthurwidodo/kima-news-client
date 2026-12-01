import { screen } from "@testing-library/react-native";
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

const KOTBAH: Resource = {
  id: "2", type: "kotbah", judul: "Kotbah Natal", tanggal: "2026-12-01",
  youtubeUrl: "https://youtu.be/abc123XYZ_-", thumbnailUrl: "https://i.ytimg.com/vi/abc123XYZ_-/hqdefault.jpg",
};
const WARTA: Resource = { ...KOTBAH, id: "1", type: "warta", judul: "Warta Desember" };

describe("ResourcesScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockParams = {};
    jest.mocked(fetchResources).mockImplementation(async (type) => (type === "warta" ? [WARTA] : [KOTBAH]));
  });

  it("opens on Warta with the warta list", async () => {
    await renderWithFlags(ResourcesScreen);

    expect(screen.getByRole("heading", { name: "Resources" })).toBeOnTheScreen();
    expect(await screen.findByText("Warta Desember")).toBeOnTheScreen();
    expect(fetchResources).toHaveBeenCalledWith("warta", 20);
  });

  it("opens on the tab named by the type param", async () => {
    mockParams = { type: "kotbah" };
    await renderWithFlags(ResourcesScreen);

    expect(await screen.findByText("Kotbah Natal")).toBeOnTheScreen();
    expect(fetchResources).toHaveBeenCalledWith("kotbah", 20);
  });

  it("says it is unavailable when disabled", async () => {
    await renderWithFlags(ResourcesScreen, { resources: false });

    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: "Resources" })).toBeNull();
    expect(fetchResources).not.toHaveBeenCalled();
  });
});
