import { fetchContacts } from "./contactsApi";

const CONTACT = { id: "1", name: "Budi", role: "Gembala", mobileNumber: "+6281234567890", sortOrder: 0 };

function mockFetch(status: number, body: unknown) {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body });
}

describe("contactsApi", () => {
  it("loads the contacts in the order the server sends them", async () => {
    const second = { ...CONTACT, id: "2", name: "Ani", sortOrder: 1 };
    mockFetch(200, { data: [CONTACT, second] });

    await expect(fetchContacts()).resolves.toEqual([
      { id: "1", name: "Budi", role: "Gembala", mobileNumber: "+6281234567890" },
      { id: "2", name: "Ani", role: "Gembala", mobileNumber: "+6281234567890" },
    ]);
    expect(jest.mocked(globalThis.fetch).mock.calls[0][0]).toMatch(/\/api\/v1\/contacts$/);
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
