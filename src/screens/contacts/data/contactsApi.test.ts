import { fetchContacts } from "./contactsApi";

const CONTACT = {
  id: "1", name: "Budi", role: "Gembala", mobileNumber: "+6281234567890", sortOrder: 0, photoUrl: "/uploads/budi.png",
};

function mockFetch(status: number, body: unknown) {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body });
}

describe("contactsApi", () => {
  it("loads the contacts in the order the server sends them", async () => {
    const second = { ...CONTACT, id: "2", name: "Ani", sortOrder: 1 };
    mockFetch(200, { data: [CONTACT, second] });

    await expect(fetchContacts()).resolves.toEqual([
      { id: "1", name: "Budi", role: "Gembala", mobileNumber: "+6281234567890", photoUrl: "/uploads/budi.png" },
      { id: "2", name: "Ani", role: "Gembala", mobileNumber: "+6281234567890", photoUrl: "/uploads/budi.png" },
    ]);
    expect(jest.mocked(globalThis.fetch).mock.calls[0][0]).toMatch(/\/api\/v1\/contacts$/);
  });

  it("reads a missing or null photo as no photo", async () => {
    mockFetch(200, { data: [{ ...CONTACT, photoUrl: null }, { ...CONTACT, id: "2", photoUrl: undefined }] });
    const contacts = await fetchContacts();
    expect(contacts.map((contact) => contact.photoUrl)).toEqual([null, null]);
  });

  it("returns an empty list", async () => {
    mockFetch(200, { data: [] });
    await expect(fetchContacts()).resolves.toEqual([]);
  });

  it("rejects a contact without a number", async () => {
    mockFetch(200, { data: [{ ...CONTACT, mobileNumber: undefined }] });
    await expect(fetchContacts()).rejects.toMatchObject({ code: "INVALID_RESPONSE" });
  });

  it("passes failures on", async () => {
    mockFetch(403, { error: { code: "FEATURE_DISABLED", message: "x" } });
    await expect(fetchContacts()).rejects.toMatchObject({ code: "FEATURE_DISABLED" });
  });
});
