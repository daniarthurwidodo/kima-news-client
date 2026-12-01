import { z } from "zod";
import { itemSchema } from "@/shared/models/http";
import { ApiError, FeatureDisabledError, getJson, postJson } from "./httpClient";

const schema = itemSchema(z.object({ id: z.string() }));

function mockFetchResponse(status: number, body: unknown) {
  globalThis.fetch = jest.fn().mockResolvedValue({
    ok: status < 400,
    status,
    json: async () => body,
  });
}

describe("httpClient", () => {
  it("parses the response from the v1 API", async () => {
    mockFetchResponse(200, { data: { id: "1" } });

    await expect(getJson("/things", schema)).resolves.toEqual({ data: { id: "1" } });
    expect(globalThis.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/api\/v1\/things$/), undefined);
  });

  it("throws ApiError when the body does not match the schema", async () => {
    mockFetchResponse(200, { data: { id: 1 } });

    await expect(getJson("/things", schema)).rejects.toMatchObject({ code: "INVALID_RESPONSE", status: 200 });
  });

  it("maps the error envelope to ApiError", async () => {
    mockFetchResponse(400, { error: { code: "VALIDATION_ERROR", message: "Data tidak valid", fields: { judul: "x" } } });

    const error = await getJson("/things", schema).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 400, code: "VALIDATION_ERROR", message: "Data tidak valid", fields: { judul: "x" } });
  });

  it("throws a generic ApiError for a non-envelope failure", async () => {
    mockFetchResponse(502, "<html>");

    await expect(getJson("/things", schema)).rejects.toMatchObject({ status: 502, code: "INTERNAL_ERROR" });
  });

  it("throws FeatureDisabledError for a disabled feature", async () => {
    mockFetchResponse(403, { error: { code: "FEATURE_DISABLED", message: "Fitur ini sedang tidak tersedia" } });

    const error = await getJson("/things", schema).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(FeatureDisabledError);
    expect(error).toBeInstanceOf(ApiError);
  });

  it("posts a JSON body", async () => {
    mockFetchResponse(201, { data: { id: "2" } });

    await postJson("/things", { judul: "a" }, schema);
    expect(globalThis.fetch).toHaveBeenCalledWith(expect.any(String), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: '{"judul":"a"}',
    });
  });
});
