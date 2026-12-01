import { fetchKomsels } from "./komselApi";

const KOMSEL = {
  id: "1", code: "KS-01", name: "Komsel Barat", pic: { name: "Budi", mobileNumber: "+6281234567890" }, location: "Jakarta Barat",
};

function mockFetch(status: number, body: unknown) {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body });
}

describe("komselApi", () => {
  it("reads the unpaginated list", async () => {
    mockFetch(200, { data: [KOMSEL] });

    await expect(fetchKomsels()).resolves.toEqual([KOMSEL]);
    expect(jest.mocked(globalThis.fetch).mock.calls[0][0]).toMatch(/\/api\/v1\/komsels$/);
  });

  it("reads a komsel without a PIC as pic null (AC-11)", async () => {
    mockFetch(200, { data: [{ ...KOMSEL, pic: null }] });

    await expect(fetchKomsels()).resolves.toEqual([{ ...KOMSEL, pic: null }]);
  });

  it("rejects a row without the pic field", async () => {
    mockFetch(200, { data: [{ ...KOMSEL, pic: undefined }] });

    await expect(fetchKomsels()).rejects.toThrow();
  });

  it("passes failures on", async () => {
    mockFetch(403, { error: { code: "FEATURE_DISABLED", message: "x" } });

    await expect(fetchKomsels()).rejects.toMatchObject({ code: "FEATURE_DISABLED" });
  });
});
