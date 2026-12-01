import { screen } from "@testing-library/react-native";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { ContactsScreen } from "./ContactsScreen";

jest.mock("expo-router", () => ({ useRouter: () => ({ replace: jest.fn() }) }));

describe("ContactsScreen", () => {
  it("shows its title", async () => {
    await renderWithFlags(ContactsScreen);
    expect(screen.getByRole("heading", { name: "Contacts" })).toBeOnTheScreen();
  });

  it("says it is unavailable when disabled", async () => {
    await renderWithFlags(ContactsScreen, { contacts: false });
    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByRole("heading", { name: "Contacts" })).toBeNull();
  });
});
