import { screen } from "@testing-library/react-native";
import { fetchTodayRenungan } from "@/shared/data/renunganApi";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { HomeScreen } from "./HomeScreen";

jest.mock("expo-router", () => ({ useRouter: () => ({ push: jest.fn() }) }));
jest.mock("@/shared/data/renunganApi", () => ({ fetchTodayRenungan: jest.fn() }));

const RENUNGAN = {
  id: "1", date: "2026-12-01", judul: "Kasih Setia", ayat: "Yohanes 3:16", isiAyat: "Karena begitu besar kasih Allah",
  deskripsi: "Isi renungan hari ini", imageUrl: null,
};

describe("HomeScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(fetchTodayRenungan).mockResolvedValue(RENUNGAN);
  });

  it("shows the app name and today's date", async () => {
    await renderWithFlags(HomeScreen);
    expect(screen.getByText("Kima News")).toBeOnTheScreen();
  });

  it("shows today's renungan in the featured card", async () => {
    await renderWithFlags(HomeScreen);
    expect(await screen.findByText("Kasih Setia")).toBeOnTheScreen();
  });

  it("says there is no renungan when none is set for today", async () => {
    jest.mocked(fetchTodayRenungan).mockResolvedValue(null);
    await renderWithFlags(HomeScreen);
    expect(await screen.findByText("Renungan hari ini belum tersedia")).toBeOnTheScreen();
  });

  it("shows an error for the renungan and keeps the header", async () => {
    jest.mocked(fetchTodayRenungan).mockRejectedValue(new Error("offline"));
    await renderWithFlags(HomeScreen);

    expect(await screen.findByText("Tidak bisa terhubung ke server")).toBeOnTheScreen();
    expect(screen.getByText("Kima News")).toBeOnTheScreen();
  });

  it("hides the renungan card while its flag is off", async () => {
    await renderWithFlags(HomeScreen, { renungan: false });

    expect(screen.queryByText("Renungan Hari Ini")).toBeNull();
    expect(screen.getByText("Belum ada konten")).toBeOnTheScreen();
  });

  it("says there is no content when all of it is off", async () => {
    await renderWithFlags(HomeScreen, { renungan: false, resources: false });
    expect(screen.getByText("Kima News")).toBeOnTheScreen();
    expect(screen.getByText("Belum ada konten")).toBeOnTheScreen();
  });

  it("keeps its content while one section is on", async () => {
    await renderWithFlags(HomeScreen, { resources: false });
    expect(screen.queryByText("Belum ada konten")).toBeNull();
  });
});
