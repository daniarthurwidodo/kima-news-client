import { fetchArticles } from "./articlesApi";

const ARTICLE = {
  id: "1",
  title: "Kima News launches",
  summary: "First headline.",
  publishedAt: "2026-12-01T09:00:00.000Z",
};

function mockFetchResponse(response: { ok: boolean; status: number; body?: unknown }) {
  globalThis.fetch = jest.fn().mockResolvedValue({
    ok: response.ok,
    status: response.status,
    json: async () => response.body,
  });
}

describe("fetchArticles", () => {
  it("returns articles from /api/v1/articles", async () => {
    mockFetchResponse({ ok: true, status: 200, body: { articles: [ARTICLE] } });

    await expect(fetchArticles()).resolves.toEqual([ARTICLE]);
    expect(globalThis.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/api\/v1\/articles$/));
  });

  it("throws on a non-2xx response", async () => {
    mockFetchResponse({ ok: false, status: 500 });

    await expect(fetchArticles()).rejects.toThrow("HTTP 500");
  });

  it("throws when the response has no articles array", async () => {
    mockFetchResponse({ ok: true, status: 200, body: { error: "nope" } });

    await expect(fetchArticles()).rejects.toThrow("Unexpected articles response shape");
  });
});
