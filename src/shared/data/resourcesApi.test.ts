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
  it("asks for one type and page, and reports the total", async () => {
    mockFetch(200, { data: [RESOURCE], meta: { page: 2, pageSize: 5, total: 8 } });

    await expect(fetchResources({ type: "kotbah", page: 2, pageSize: 5 })).resolves.toEqual({
      items: [RESOURCE],
      total: 8,
    });
    expect(requestedUrl()).toMatch(/\/api\/v1\/resources\?type=kotbah&page=2&pageSize=5$/);
  });

  it("appends the search text last", async () => {
    mockFetch(200, { data: [], meta: { page: 1, pageSize: 20, total: 0 } });

    await fetchResources({ type: "warta", query: "natal 2026", page: 1, pageSize: 20 });

    expect(requestedUrl()).toMatch(/\/api\/v1\/resources\?type=warta&page=1&pageSize=20&q=natal%202026$/);
  });

  it("passes failures on", async () => {
    mockFetch(403, { error: { code: "FEATURE_DISABLED", message: "x" } });

    await expect(fetchResources({ type: "warta", page: 1, pageSize: 20 })).rejects.toMatchObject({
      code: "FEATURE_DISABLED",
    });
  });
});
