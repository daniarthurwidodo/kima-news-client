import { fireEvent, screen } from "@testing-library/react-native";
import { ApiError } from "@/shared/data/httpClient";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { fetchPersembahans } from "./data/persembahanApi";
import { GivingScreen } from "./GivingScreen";

jest.mock("expo-router", () => ({ useRouter: () => ({ replace: jest.fn() }) }));
jest.mock("expo-clipboard", () => ({ setStringAsync: jest.fn() }));
jest.mock("./data/persembahanApi", () => ({ fetchPersembahans: jest.fn() }));
jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

const item = (id: string, jenis: string, sortOrder: number) => ({
  id, jenis, sortOrder, pic: { name: "Sari", mobileNumber: "+6281234567890" }, accountNumber: `12345678${id}`,
  bankName: "BCA", accountHolder: "GKI Kima",
});

describe("GivingScreen", () => {
  beforeEach(() => jest.clearAllMocks());

  it("shows the header card and the items in the server's order (AC-1)", async () => {
    jest.mocked(fetchPersembahans).mockResolvedValue([item("2", "Misi", 1), item("3", "Pembangunan", 1), item("1", "Zakat", 2)]);
    await renderWithFlags(GivingScreen);

    expect(screen.getByRole("heading", { name: "Giving" })).toBeOnTheScreen();
    expect(screen.getByText("Memberi dari hati")).toBeOnTheScreen();
    await screen.findByText("Misi");
    const titles = screen.getAllByText(/^(Misi|Pembangunan|Zakat)$/).map((node) => node.props.children);
    expect(titles).toEqual(["Misi", "Pembangunan", "Zakat"]);
  });

  it("keeps an item whose PIC contact is gone, without its PIC row, and calls the contact's number (AC-11)", async () => {
    const changedNumber = { name: "Sari", mobileNumber: "+6289876543210" };
    jest.mocked(fetchPersembahans).mockResolvedValue([{ ...item("1", "Misi", 0), pic: changedNumber }, { ...item("2", "Zakat", 1), pic: null }]);
    await renderWithFlags(GivingScreen);

    expect(await screen.findByText("Zakat")).toBeOnTheScreen();
    expect(screen.getAllByRole("button", { name: /^Telepon/ })).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Telepon Sari 0898-7654-3210" })).toBeOnTheScreen();
  });

  it("says when there is nothing yet", async () => {
    jest.mocked(fetchPersembahans).mockResolvedValue([]);
    await renderWithFlags(GivingScreen);

    expect(await screen.findByText("Belum ada data persembahan")).toBeOnTheScreen();
  });

  it("shows the error and loads again on retry", async () => {
    jest
      .mocked(fetchPersembahans)
      .mockRejectedValueOnce(new ApiError({ status: 500, code: "INTERNAL_ERROR", message: "Terjadi kesalahan pada server" }))
      .mockResolvedValue([item("1", "Misi", 0)]);
    await renderWithFlags(GivingScreen);

    expect(await screen.findByText("Terjadi kesalahan pada server")).toBeOnTheScreen();
    await fireEvent.press(screen.getByText("Coba lagi"));

    expect(await screen.findByText("Misi")).toBeOnTheScreen();
    expect(fetchPersembahans).toHaveBeenCalledTimes(2);
  });

  it("says it is unavailable when disabled, without loading", async () => {
    await renderWithFlags(GivingScreen, { persembahan: false });

    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: "Giving" })).toBeNull();
    expect(fetchPersembahans).not.toHaveBeenCalled();
  });
});
