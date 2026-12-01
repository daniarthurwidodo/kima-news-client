import { resolveImageUrl } from "./imageUrl";

describe("resolveImageUrl", () => {
  it("puts a local upload on the CMS host", () => {
    expect(resolveImageUrl("/uploads/a.png")).toMatch(/^https?:\/\/[^/]+\/uploads\/a\.png$/);
    expect(resolveImageUrl("/uploads/a.png")).not.toContain("/api/v1");
  });

  it("leaves a full URL alone", () => {
    const url = "https://x.public.blob.vercel-storage.com/a.png";
    expect(resolveImageUrl(url)).toBe(url);
  });
});
