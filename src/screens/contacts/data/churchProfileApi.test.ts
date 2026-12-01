import { fetchChurchProfile } from "./churchProfileApi";

const PROFILE = {
  name: "Kima", logoUrl: null, address: null, mapsUrl: null, youtubeUrl: null, instagramUrl: null,
  facebookUrl: null, websiteUrl: null, whatsappNumber: "+6281234567890",
};

function mockFetch(status: number, body: unknown) {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body });
}

describe("churchProfileApi", () => {
  it("loads the church profile", async () => {
    mockFetch(200, { data: PROFILE });

    await expect(fetchChurchProfile()).resolves.toEqual(PROFILE);
    expect(jest.mocked(globalThis.fetch).mock.calls[0][0]).toMatch(/\/api\/v1\/church-profile$/);
  });

  it("rejects a profile without a name", async () => {
    mockFetch(200, { data: { ...PROFILE, name: undefined } });
    await expect(fetchChurchProfile()).rejects.toMatchObject({ code: "INVALID_RESPONSE" });
  });

  it("passes failures on", async () => {
    mockFetch(500, { error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan pada server" } });
    await expect(fetchChurchProfile()).rejects.toMatchObject({ code: "INTERNAL_ERROR" });
  });
});
