import { fireEvent, screen, within } from "@testing-library/react-native";
import { fetchChurchProfile } from "@/screens/contacts/data/churchProfileApi";
import { fetchContacts } from "@/screens/contacts/data/contactsApi";
import { ApiError } from "@/shared/data/httpClient";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { ContactsScreen } from "./ContactsScreen";

jest.mock("expo-router", () => ({ useRouter: () => ({ replace: jest.fn() }) }));
jest.mock("@/screens/contacts/data/contactsApi", () => ({ fetchContacts: jest.fn() }));
jest.mock("@/screens/contacts/data/churchProfileApi", () => ({ fetchChurchProfile: jest.fn() }));

const contact = (id: string, name: string) => ({
  id, name, role: "Pengurus", mobileNumber: "+6281234567890", photoUrl: null,
});
const PROFILE = {
  name: "Gereja Kima", logoUrl: null, address: null, mapsUrl: null, youtubeUrl: null, instagramUrl: null,
  facebookUrl: null, websiteUrl: null, whatsappNumber: null,
};

describe("ContactsScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(fetchChurchProfile).mockResolvedValue(PROFILE);
  });

  it("shows the church profile card above the contact list", async () => {
    jest.mocked(fetchContacts).mockResolvedValue([contact("1", "Andi")]);
    await renderWithFlags(ContactsScreen);

    expect(await screen.findByText("Gereja Kima")).toBeOnTheScreen();
    expect(await screen.findByText("Andi")).toBeOnTheScreen();
  });

  it("scrolls the heading and the profile card with the list", async () => {
    jest.mocked(fetchContacts).mockResolvedValue([contact("1", "Andi")]);
    await renderWithFlags(ContactsScreen);

    const list = screen.getByTestId("contacts-list");
    expect(await within(list).findByText("Gereja Kima")).toBeOnTheScreen();
    expect(within(list).getByRole("heading", { name: "Contacts" })).toBeOnTheScreen();
    expect(await within(list).findByText("Andi")).toBeOnTheScreen();
  });

  it("keeps the heading and the profile card above the list's empty and error states", async () => {
    jest
      .mocked(fetchContacts)
      .mockRejectedValueOnce(new ApiError({ status: 500, code: "INTERNAL_ERROR", message: "Gagal memuat kontak" }))
      .mockResolvedValue([]);
    await renderWithFlags(ContactsScreen);

    const list = screen.getByTestId("contacts-list");
    expect(await within(list).findByText("Gagal memuat kontak")).toBeOnTheScreen();
    expect(within(list).getByText("Gereja Kima")).toBeOnTheScreen();
    await fireEvent.press(within(list).getByRole("button", { name: "Coba lagi" }));

    expect(await within(list).findByText("Belum ada kontak")).toBeOnTheScreen();
    expect(within(list).getByRole("heading", { name: "Contacts" })).toBeOnTheScreen();
    expect(fetchChurchProfile).toHaveBeenCalledTimes(1);
  });

  it("keeps the list when the profile fails, and retries only the profile (AC-8)", async () => {
    jest.mocked(fetchContacts).mockResolvedValue([contact("1", "Andi")]);
    jest
      .mocked(fetchChurchProfile)
      .mockRejectedValueOnce(new ApiError({ status: 500, code: "INTERNAL_ERROR", message: "Terjadi kesalahan pada server" }));
    await renderWithFlags(ContactsScreen);

    const list = screen.getByTestId("contacts-list");
    expect(await within(list).findByText("Terjadi kesalahan pada server")).toBeOnTheScreen();
    expect(await within(list).findByText("Andi")).toBeOnTheScreen();
    await fireEvent.press(within(list).getByRole("button", { name: "Coba lagi" }));

    expect(await screen.findByText("Gereja Kima")).toBeOnTheScreen();
    expect(fetchChurchProfile).toHaveBeenCalledTimes(2);
    expect(fetchContacts).toHaveBeenCalledTimes(1);
  });

  it("lists the contacts in the order the server sorted them (AC-1)", async () => {
    jest.mocked(fetchContacts).mockResolvedValue([contact("2", "Ani"), contact("3", "Citra"), contact("1", "Andi")]);
    await renderWithFlags(ContactsScreen);

    expect(screen.getByRole("heading", { name: "Contacts" })).toBeOnTheScreen();
    await screen.findByText("Ani");
    const list = screen.getByTestId("contacts-list");
    expect(within(list).getAllByText(/^(Ani|Citra|Andi)$/).map((name) => name.props.children)).toEqual([
      "Ani", "Citra", "Andi",
    ]);
  });

  it("shows the empty state (AC-6)", async () => {
    jest.mocked(fetchContacts).mockResolvedValue([]);
    await renderWithFlags(ContactsScreen);

    expect(await screen.findByText("Belum ada kontak")).toBeOnTheScreen();
  });

  it("shows the error and loads again on retry", async () => {
    jest
      .mocked(fetchContacts)
      .mockRejectedValueOnce(new ApiError({ status: 500, code: "INTERNAL_ERROR", message: "Terjadi kesalahan pada server" }))
      .mockResolvedValue([contact("1", "Andi")]);
    await renderWithFlags(ContactsScreen);

    expect(await screen.findByText("Terjadi kesalahan pada server")).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole("button", { name: "Coba lagi" }));

    expect(await screen.findByText("Andi")).toBeOnTheScreen();
    expect(fetchContacts).toHaveBeenCalledTimes(2);
  });

  it("says it is unavailable when disabled", async () => {
    await renderWithFlags(ContactsScreen, { contacts: false });

    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: "Contacts" })).toBeNull();
    expect(fetchContacts).not.toHaveBeenCalled();
    expect(fetchChurchProfile).not.toHaveBeenCalled();
  });
});
