import { fireEvent, screen } from "@testing-library/react-native";
import { fetchRenungan, fetchTodayRenungan } from "@/shared/data/renunganApi";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { RenunganScreen } from "./RenunganScreen";

jest.mock("expo-router", () => ({ useRouter: () => ({ back: jest.fn(), replace: jest.fn(), canGoBack: () => true }) }));
jest.mock("@/shared/data/renunganApi", () => ({
  fetchRenungan: jest.fn(),
  fetchTodayRenungan: jest.fn(),
  fetchRenunganDates: jest.fn(async () => []),
}));
jest.mock("./components/RenunganCalendarSheet", () => {
  const { Text } = jest.requireActual("react-native");
  return {
    RenunganCalendarSheet: ({ onSelect }: { onSelect: (date: string) => void }) => (
      <Text onPress={() => onSelect("2026-11-30")}>pilih 30 November</Text>
    ),
  };
});

const RENUNGAN = {
  id: "1", date: "2026-12-01", judul: "Kasih Setia", ayat: "Yohanes 3:16", isiAyat: "Karena begitu besar kasih Allah",
  deskripsi: "Isi renungan hari ini", imageUrl: null,
};

describe("RenunganScreen", () => {
  beforeEach(() => jest.clearAllMocks());

  it("shows today's renungan", async () => {
    jest.mocked(fetchTodayRenungan).mockResolvedValue(RENUNGAN);
    await renderWithFlags(RenunganScreen);

    expect(await screen.findByText("Kasih Setia")).toBeOnTheScreen();
    for (const text of ["Selasa, 1 Desember 2026", "Yohanes 3:16", RENUNGAN.isiAyat, RENUNGAN.deskripsi]) {
      expect(screen.getByText(text)).toBeOnTheScreen();
    }
    expect(screen.queryByLabelText("Gambar renungan")).toBeNull();
  });

  it("shows the image when there is one", async () => {
    jest.mocked(fetchTodayRenungan).mockResolvedValue({ ...RENUNGAN, imageUrl: "/uploads/a.png" });
    await renderWithFlags(RenunganScreen);

    const image = await screen.findByLabelText("Gambar renungan");
    expect(image.props.source.uri).toMatch(/\/uploads\/a\.png$/);
    expect(image.props.style).toMatchObject({ aspectRatio: 16 / 9 });
  });

  it("offers the calendar when today has none", async () => {
    jest.mocked(fetchTodayRenungan).mockResolvedValue(null);
    await renderWithFlags(RenunganScreen);

    expect(await screen.findByText("Renungan hari ini belum tersedia")).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole("button", { name: "Buka kalender" }));
    expect(screen.getByText("pilih 30 November")).toBeOnTheScreen();
  });

  it("loads the picked day and closes the calendar", async () => {
    jest.mocked(fetchTodayRenungan).mockResolvedValue(RENUNGAN);
    jest.mocked(fetchRenungan).mockResolvedValue({ ...RENUNGAN, date: "2026-11-30", judul: "Kemarin" });
    await renderWithFlags(RenunganScreen);
    await fireEvent.press(await screen.findByRole("button", { name: "Pilih tanggal renungan" }));
    await fireEvent.press(screen.getByText("pilih 30 November"));

    expect(await screen.findByText("Kemarin")).toBeOnTheScreen();
    expect(fetchRenungan).toHaveBeenCalledWith("2026-11-30");
    expect(screen.queryByText("pilih 30 November")).toBeNull();
  });

  it("is unavailable and asks nothing while the flag is off", async () => {
    await renderWithFlags(RenunganScreen, { renungan: false });

    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(fetchTodayRenungan).not.toHaveBeenCalled();
  });
});
