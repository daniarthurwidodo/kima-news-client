import { fireEvent, screen, waitFor, within } from "@testing-library/react-native";
import { fetchKomsels } from "@/screens/community/data/komselApi";
import { ApiError } from "@/shared/data/httpClient";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { CommunityScreen } from "./CommunityScreen";

const mockPush = jest.fn();
jest.mock("expo-router", () => ({ useRouter: () => ({ replace: jest.fn(), push: mockPush }) }));
jest.mock("@/screens/community/data/komselApi", () => ({ fetchKomsels: jest.fn() }));
jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

const picNamed = (name: string) => ({ name, mobileNumber: "+6281234567890" });
const KOMSELS = [
  { id: "2", code: "KS-02", name: "Barat Raya", pic: picNamed("Budi"), location: "Jakarta Barat" },
  { id: "1", code: "KS-01", name: "Kasih", pic: picNamed("Sari"), location: "Selatan" },
  { id: "3", code: "KS-03", name: "Timur", pic: null, location: "Bekasi" },
];
const komselTitles = () =>
  screen.getAllByRole("heading").map((heading) => heading.props.children).filter((name) => KOMSELS.some((komsel) => komsel.name === name));

describe("CommunityScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(fetchKomsels).mockResolvedValue(KOMSELS);
  });

  it("shows its title", async () => {
    await renderWithFlags(CommunityScreen);
    expect(screen.getByRole("heading", { name: "Community" })).toBeOnTheScreen();
  });

  it("shows the prayer request card and opens the form from it", async () => {
    await renderWithFlags(CommunityScreen);
    expect(screen.getByRole("heading", { name: "Kirim Prayer Request" })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole("button", { name: "Tulis permohonan" }));
    expect(mockPush).toHaveBeenCalledWith("/prayer-request");
  });

  it("hides the prayer request card while its flag is off and komsel is on", async () => {
    await renderWithFlags(CommunityScreen, { prayer_request: false });
    expect(screen.queryByRole("heading", { name: "Kirim Prayer Request" })).toBeNull();
    expect(screen.queryByText("Fitur ini sedang tidak tersedia")).toBeNull();
    expect(await screen.findByRole("heading", { name: "Komsel" })).toBeOnTheScreen();
  });

  it("says it is unavailable when disabled", async () => {
    await renderWithFlags(CommunityScreen, { komsel: false, prayer_request: false });
    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: "Community" })).toBeNull();
  });

  it("hides the komsel section and skips the request while its flag is off", async () => {
    await renderWithFlags(CommunityScreen, { komsel: false });
    expect(screen.queryByText("Fitur ini sedang tidak tersedia")).toBeNull();
    expect(screen.getByRole("heading", { name: "Kirim Prayer Request" })).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: "Komsel" })).toBeNull();
    expect(fetchKomsels).not.toHaveBeenCalled();
  });

  it("lists the komsels below the prayer card in the server's order (AC-1)", async () => {
    await renderWithFlags(CommunityScreen);

    expect(await screen.findByRole("heading", { name: "Barat Raya" })).toBeOnTheScreen();
    expect(screen.getByRole("heading", { name: "Komsel" })).toBeOnTheScreen();
    expect(komselTitles()).toEqual(["Barat Raya", "Kasih", "Timur"]);
  });

  it("shows the code, PIC and location on each card", async () => {
    await renderWithFlags(CommunityScreen);
    await screen.findByRole("heading", { name: "Barat Raya" });

    for (const value of ["KS-02", "Budi", "Jakarta Barat"]) expect(screen.getByText(value)).toBeOnTheScreen();
  });

  it("keeps a komsel whose PIC contact was deleted, without a PIC row (AC-11)", async () => {
    await renderWithFlags(CommunityScreen);
    await screen.findByRole("heading", { name: "Timur" });

    expect(screen.getByRole("button", { name: "Buka Bekasi di Google Maps" })).toBeOnTheScreen();
    expect(screen.getAllByRole("button", { name: /^Telepon / })).toHaveLength(2);
  });

  it("shows the empty state and keeps the prayer card (AC-7)", async () => {
    jest.mocked(fetchKomsels).mockResolvedValue([]);
    await renderWithFlags(CommunityScreen);

    expect(await screen.findByText("Belum ada komsel")).toBeOnTheScreen();
    expect(screen.getByRole("heading", { name: "Kirim Prayer Request" })).toBeOnTheScreen();
  });

  it("filters by name or location as the member types, without a request (AC-8)", async () => {
    await renderWithFlags(CommunityScreen);
    await screen.findByRole("heading", { name: "Barat Raya" });

    await fireEvent.changeText(screen.getByLabelText("Cari komsel"), "sel");

    expect(komselTitles()).toEqual(["Kasih"]);
    await fireEvent.changeText(screen.getByLabelText("Cari komsel"), "BEKASI");
    expect(komselTitles()).toEqual(["Timur"]);
    expect(fetchKomsels).toHaveBeenCalledTimes(1);
  });

  it("says so when the search matches nothing", async () => {
    await renderWithFlags(CommunityScreen);
    await screen.findByRole("heading", { name: "Barat Raya" });

    await fireEvent.changeText(screen.getByLabelText("Cari komsel"), "zzz");

    expect(screen.getByText("Komsel tidak ditemukan")).toBeOnTheScreen();
    expect(komselTitles()).toEqual([]);
  });

  it("offers a retry when the list cannot be loaded", async () => {
    jest.mocked(fetchKomsels).mockRejectedValueOnce(new ApiError({ status: 500, code: "INTERNAL_ERROR", message: "Gagal" }));
    await renderWithFlags(CommunityScreen);

    const section = await screen.findByTestId("komsel-section");
    await fireEvent.press(await within(section).findByRole("button", { name: /coba lagi/i }));

    await waitFor(() => expect(screen.getByRole("heading", { name: "Barat Raya" })).toBeOnTheScreen());
    expect(screen.getByRole("heading", { name: "Kirim Prayer Request" })).toBeOnTheScreen();
  });
});
