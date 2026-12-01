import { screen } from "@testing-library/react-native";
import { ApiError } from "@/shared/data/httpClient";
import { fetchTodayRenungan } from "@/shared/data/renunganApi";
import { fetchResources } from "@/shared/data/resourcesApi";
import type { Resource } from "@/shared/models/resource";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { HomeScreen } from "./HomeScreen";

jest.mock("expo-router", () => ({ useRouter: () => ({ push: jest.fn() }) }));
jest.mock("@/shared/data/renunganApi", () => ({ fetchTodayRenungan: jest.fn() }));
jest.mock("@/shared/data/resourcesApi", () => ({ fetchResources: jest.fn() }));

const RENUNGAN = {
  id: "1", date: "2026-12-01", judul: "Kasih Setia", ayat: "Yohanes 3:16", isiAyat: "Karena begitu besar kasih Allah",
  deskripsi: "Isi renungan hari ini", imageUrl: null,
};

function resource(id: number, type: Resource["type"]): Resource {
  return {
    id: String(id), type, judul: `${type === "warta" ? "Warta" : "Kotbah"} ${id}`, tanggal: "2026-12-01",
    youtubeUrl: `https://youtu.be/video${id}`, thumbnailUrl: `https://i.ytimg.com/vi/video${id}/hqdefault.jpg`,
  };
}

describe("HomeScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(fetchTodayRenungan).mockResolvedValue(RENUNGAN);
    jest.mocked(fetchResources).mockImplementation(async ({ type }) => ({ items: [resource(1, type)], total: 1 }));
  });

  it("shows the app name and today's date", async () => {
    await renderWithFlags(HomeScreen);
    expect(screen.getByText("Kima News")).toBeOnTheScreen();
  });

  it("shows today's renungan in the featured card", async () => {
    await renderWithFlags(HomeScreen);
    expect(await screen.findByText("Kasih Setia")).toBeOnTheScreen();
  });

  it("shows the warta and kotbah rails with the newest five", async () => {
    await renderWithFlags(HomeScreen);

    expect(await screen.findByText("Warta Terbaru")).toBeOnTheScreen();
    expect(screen.getByText("Kotbah Terbaru")).toBeOnTheScreen();
    expect(fetchResources).toHaveBeenCalledWith({ type: "warta", query: "", page: 1, pageSize: 5 });
    expect(fetchResources).toHaveBeenCalledWith({ type: "kotbah", query: "", page: 1, pageSize: 5 });
    expect(await screen.findByText("Warta 1")).toBeOnTheScreen();
  });

  it("still loads the rails when there is no renungan today", async () => {
    jest.mocked(fetchTodayRenungan).mockResolvedValue(null);
    await renderWithFlags(HomeScreen);

    expect(await screen.findByText("Renungan hari ini belum tersedia")).toBeOnTheScreen();
    expect(await screen.findByText("Warta 1")).toBeOnTheScreen();
  });

  it("shows an error only for the rail that failed", async () => {
    jest.mocked(fetchResources).mockImplementation(async ({ type }) => {
      if (type === "kotbah") throw new ApiError({ status: 500, code: "INTERNAL_ERROR", message: "Gagal memuat kotbah" });
      return { items: [resource(1, type)], total: 1 };
    });
    await renderWithFlags(HomeScreen);

    expect(await screen.findByText("Gagal memuat kotbah")).toBeOnTheScreen();
    expect(screen.getByText("Kasih Setia")).toBeOnTheScreen();
    expect(screen.getByText("Warta 1")).toBeOnTheScreen();
  });

  it("hides the renungan card while its flag is off and does not fetch it", async () => {
    await renderWithFlags(HomeScreen, { renungan: false });

    expect(screen.queryByText("Renungan Hari Ini")).toBeNull();
    expect(fetchTodayRenungan).not.toHaveBeenCalled();
    expect(await screen.findByText("Warta 1")).toBeOnTheScreen();
  });

  it("hides the rails while the resources flag is off and does not fetch them", async () => {
    await renderWithFlags(HomeScreen, { resources: false });

    expect(screen.queryByText("Warta Terbaru")).toBeNull();
    expect(fetchResources).not.toHaveBeenCalled();
    expect(await screen.findByText("Kasih Setia")).toBeOnTheScreen();
  });

  it("says there is no content when everything is off", async () => {
    await renderWithFlags(HomeScreen, { renungan: false, resources: false });

    expect(screen.getByText("Kima News")).toBeOnTheScreen();
    expect(screen.getByText("Belum ada konten")).toBeOnTheScreen();
  });
});
