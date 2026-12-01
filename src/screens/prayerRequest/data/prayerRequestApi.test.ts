import { submitPrayerRequest } from "./prayerRequestApi";

const PAYLOAD = { judul: "Tes", deskripsi: "Mohon doa", website: "" };

describe("submitPrayerRequest", () => {
  it("posts the payload and returns only the id", async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({ ok: true, status: 201, json: async () => ({ data: { id: "12" } }) });

    await expect(submitPrayerRequest(PAYLOAD)).resolves.toEqual({ id: "12" });

    const [url, init] = jest.mocked(globalThis.fetch).mock.calls[0];
    expect(url).toMatch(/\/api\/v1\/prayer-requests$/);
    expect(init).toMatchObject({ method: "POST", body: JSON.stringify(PAYLOAD) });
  });
});
