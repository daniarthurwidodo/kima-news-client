import { fireEvent, render, screen } from "@testing-library/react-native";
import type { RemoteData } from "@/shared/hooks/useRemoteData";
import type { Resource } from "@/shared/models/resource";
import { SectionRail } from "./SectionRail";

const mockPush = jest.fn();
jest.mock("expo-router", () => ({ useRouter: () => ({ push: mockPush }) }));

const RESOURCE: Resource = {
  id: "1", type: "kotbah", judul: "Kotbah Natal", tanggal: "2026-12-01",
  youtubeUrl: "https://youtu.be/abc123XYZ_-", thumbnailUrl: "https://i.ytimg.com/vi/abc123XYZ_-/hqdefault.jpg",
};

function railOf(data: Resource[]): RemoteData<Resource[]> {
  return { data, isLoading: false, errorMessage: null, isUnavailable: false, reload: jest.fn() };
}

describe("SectionRail", () => {
  beforeEach(() => jest.clearAllMocks());

  it("shows the title, the cards and See All", async () => {
    await render(<SectionRail label="Kotbah" type="kotbah" rail={railOf([RESOURCE])} />);

    expect(screen.getByText("Kotbah Terbaru")).toBeOnTheScreen();
    expect(screen.getByText("Kotbah Natal")).toBeOnTheScreen();
    expect(screen.getByText("See All")).toBeOnTheScreen();
  });

  it("opens the Resources tab on its own type", async () => {
    await render(<SectionRail label="Kotbah" type="kotbah" rail={railOf([RESOURCE])} />);

    await fireEvent.press(screen.getByRole("button", { name: "Lihat semua Kotbah" }));

    expect(mockPush).toHaveBeenCalledWith({ pathname: "/(tabs)/resources", params: { type: "kotbah" } });
  });

  it("says there is nothing yet when the rail is empty", async () => {
    await render(<SectionRail label="Warta" type="warta" rail={railOf([])} />);

    expect(screen.getByText("Belum ada Warta")).toBeOnTheScreen();
  });
});
