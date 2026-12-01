import { fetchPersembahans } from "./persembahanApi";

const ITEM = {
  id: "1", jenis: "Persepuluhan", pic: { name: "Sari", mobileNumber: "+6281234567890" }, accountNumber: "1234567890",
  bankName: "BCA", accountHolder: "GKI Kima", sortOrder: 1,
};

function mockFetch(status: number, body: unknown) {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body });
}

describe("persembahanApi", () => {
  it("loads the whole list in the server's order", async () => {
    const second = { ...ITEM, id: "2", jenis: "Misi", sortOrder: 2 };
    mockFetch(200, { data: [ITEM, second] });

    await expect(fetchPersembahans()).resolves.toEqual([ITEM, second]);
    expect(jest.mocked(globalThis.fetch).mock.calls[0][0]).toMatch(/\/api\/v1\/persembahans$/);
  });

  it("accepts an item without a PIC (AC-11)", async () => {
    mockFetch(200, { data: [{ ...ITEM, pic: null }] });

    await expect(fetchPersembahans()).resolves.toEqual([{ ...ITEM, pic: null }]);
  });

  it("rejects a body that is not the list shape", async () => {
    mockFetch(200, { data: [{ ...ITEM, accountNumber: 123 }] });

    await expect(fetchPersembahans()).rejects.toThrow();
  });

  it("passes failures on", async () => {
    mockFetch(403, { error: { code: "FEATURE_DISABLED", message: "x" } });

    await expect(fetchPersembahans()).rejects.toMatchObject({ code: "FEATURE_DISABLED" });
  });
});
