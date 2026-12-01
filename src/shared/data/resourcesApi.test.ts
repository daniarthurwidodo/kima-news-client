import { fetchResources } from "./resourcesApi";

const RESOURCE = {
  id: "1", type: "kotbah", judul: "Kotbah Natal", tanggal: "2026-12-01",
  youtubeUrl: "https://youtu.be/abc123XYZ_-", thumbnailUrl: "https://i.ytimg.com/vi/abc123XYZ_-/hqdefault.jpg",
};

function mockFetch(status: number, body: unknown) {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body });
}
const requestedUrl = () => jest.mocked(globalThis.fetch).mock.calls[0][0];

describe("resourcesApi", () => {
  it("asks for one type at the requested page size", async () => {
    mockFetch(200, { data: [RESOURCE], meta: { page: 1, pageSize: 5, total: 8 } });

    await expect(fetchResources("kotbah", 5)).resolves.toEqual([RESOURCE]);
    expect(requestedUrl()).toMatch(/\/api\/v1\/resources\?type=kotbah&pageSize=5$/);
  });

  it("passes failures on", async () => {
    mockFetch(403, { error: { code: "FEATURE_DISABLED", message: "x" } });

    await expect(fetchResources("warta", 5)).rejects.toMatchObject({ code: "FEATURE_DISABLED" });
  });
});
