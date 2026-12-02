import { renderHook, waitFor } from "@testing-library/react-native";
import { fetchContacts } from "@/screens/contacts/data/contactsApi";
import { useContacts } from "./useContacts";

jest.mock("@/screens/contacts/data/contactsApi", () => ({ fetchContacts: jest.fn() }));

const CONTACT = { id: "1", name: "Budi", role: "Gembala", mobileNumber: "+6281234567890", photoUrl: null };

describe("useContacts", () => {
  it("loads the contacts", async () => {
    jest.mocked(fetchContacts).mockResolvedValue([CONTACT]);

    const { result } = await renderHook(() => useContacts());

    await waitFor(() => expect(result.current.data).toEqual([CONTACT]));
    expect(fetchContacts).toHaveBeenCalledTimes(1);
  });
});
