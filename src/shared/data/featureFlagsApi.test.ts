import { fetchFeatureFlags } from "./featureFlagsApi";

function mockFetchBody(body: unknown) {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: true, status: 200, json: async () => body });
}

describe("fetchFeatureFlags", () => {
  it("returns the flag map from /api/v1/feature-flags", async () => {
    mockFetchBody({ data: { contacts: false } });

    await expect(fetchFeatureFlags()).resolves.toEqual({ contacts: false });
    expect(globalThis.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/api\/v1\/feature-flags$/), undefined);
  });

  it("throws on an unexpected body", async () => {
    mockFetchBody({ data: { contacts: "no" } });
    await expect(fetchFeatureFlags()).rejects.toMatchObject({ code: "INVALID_RESPONSE" });
  });
});
