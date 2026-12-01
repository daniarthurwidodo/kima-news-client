import { fireEvent, screen, within } from "@testing-library/react-native";
import { fetchContacts } from "@/screens/contacts/data/contactsApi";
import { ApiError } from "@/shared/data/httpClient";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { ContactsScreen } from "./ContactsScreen";

jest.mock("expo-router", () => ({ useRouter: () => ({ replace: jest.fn() }) }));
jest.mock("@/screens/contacts/data/contactsApi", () => ({ fetchContacts: jest.fn() }));

const contact = (id: string, name: string) => ({ id, name, role: "Pengurus", mobileNumber: "+6281234567890" });

describe("ContactsScreen", () => {
  beforeEach(() => jest.clearAllMocks());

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
  });
});
