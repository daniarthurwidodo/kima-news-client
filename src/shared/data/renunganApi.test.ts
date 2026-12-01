import { fetchRenungan, fetchRenunganDates, fetchTodayRenungan } from "./renunganApi";

const RENUNGAN = {
  id: "1", date: "2026-12-01", judul: "Kasih", ayat: "Yohanes 3:16", isiAyat: "Isi", deskripsi: "Teks", imageUrl: null,
};

function mockFetch(status: number, body: unknown) {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body });
}
const requestedUrl = () => jest.mocked(globalThis.fetch).mock.calls[0][0];

describe("renunganApi", () => {
  it("reads today", async () => {
    mockFetch(200, { data: RENUNGAN });
    await expect(fetchTodayRenungan()).resolves.toEqual(RENUNGAN);
    expect(requestedUrl()).toMatch(/\/api\/v1\/renungan\/today$/);
  });

  it("reads one date", async () => {
    mockFetch(200, { data: RENUNGAN });
    await fetchRenungan("2026-12-01");
    expect(requestedUrl()).toMatch(/\/api\/v1\/renungan\?date=2026-12-01$/);
  });

  it("reads the dates of a month", async () => {
    mockFetch(200, { data: ["2026-12-01"] });
    await expect(fetchRenunganDates("2026-12")).resolves.toEqual(["2026-12-01"]);
    expect(requestedUrl()).toMatch(/\/api\/v1\/renungan\/dates\?month=2026-12$/);
  });

  it("returns null when there is none", async () => {
    mockFetch(404, { error: { code: "NOT_FOUND", message: "Data tidak ditemukan" } });
    await expect(fetchTodayRenungan()).resolves.toBeNull();
    await expect(fetchRenungan("2026-11-01")).resolves.toBeNull();
  });

  it("passes other failures on", async () => {
    mockFetch(403, { error: { code: "FEATURE_DISABLED", message: "x" } });
    await expect(fetchTodayRenungan()).rejects.toMatchObject({ code: "FEATURE_DISABLED" });
  });
});
