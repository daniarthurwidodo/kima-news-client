import { fireEvent, screen } from "@testing-library/react-native";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { RenunganFeaturedCard } from "./RenunganFeaturedCard";

const mockPush = jest.fn();
jest.mock("expo-router", () => ({ useRouter: () => ({ push: mockPush }) }));

const RENUNGAN = {
  id: "1", date: "2026-12-01", judul: "Kasih Setia", ayat: "Yohanes 3:16", isiAyat: "Karena begitu besar kasih Allah",
  deskripsi: "Isi renungan hari ini", imageUrl: null,
};

describe("RenunganFeaturedCard", () => {
  beforeEach(() => jest.clearAllMocks());

  it("shows the title and verse of today's renungan", async () => {
    await renderWithFlags(() => <RenunganFeaturedCard renungan={RENUNGAN} />);

    expect(screen.getByText("Renungan Hari Ini")).toBeOnTheScreen();
    expect(screen.getByText("Kasih Setia")).toBeOnTheScreen();
    expect(screen.getByText("Yohanes 3:16")).toBeOnTheScreen();
    expect(screen.queryByLabelText("Gambar renungan")).toBeNull();
  });

  it("shows the renungan image when there is one", async () => {
    await renderWithFlags(() => <RenunganFeaturedCard renungan={{ ...RENUNGAN, imageUrl: "/uploads/a.jpg" }} />);

    const image = screen.getByLabelText("Gambar renungan");
    expect(image.props.source.uri).toMatch(/\/uploads\/a\.jpg$/);
    expect(image.props.style).toMatchObject({ aspectRatio: 16 / 9 });
  });

  it("opens the renungan screen when tapped", async () => {
    await renderWithFlags(() => <RenunganFeaturedCard renungan={RENUNGAN} />);
    await fireEvent.press(screen.getByRole("button", { name: "Renungan Hari Ini" }));

    expect(mockPush).toHaveBeenCalledWith("/renungan");
  });

  it("says no renungan is available and links to the calendar", async () => {
    await renderWithFlags(() => <RenunganFeaturedCard renungan={null} />);

    expect(screen.getByText("Renungan hari ini belum tersedia")).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole("button", { name: "Buka kalender" }));
    expect(mockPush).toHaveBeenCalledWith("/renungan");
  });
});
