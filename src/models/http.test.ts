import { z } from "zod";
import { errorSchema, itemSchema, listSchema } from "./http";

const item = z.object({ id: z.string() });

describe("itemSchema", () => {
  it("accepts an item and ignores unknown keys inside data", () => {
    expect(itemSchema(item).parse({ data: { id: "1", extra: true } })).toEqual({ data: { id: "1" } });
  });

  it.each([{ data: { id: "1" }, success: true }, {}, { items: [] }])("rejects %o", (body) => {
    expect(itemSchema(item).safeParse(body).success).toBe(false);
  });
});

describe("listSchema", () => {
  it("accepts a list with or without meta", () => {
    const meta = { page: 1, pageSize: 20, total: 1 };
    expect(listSchema(item).safeParse({ data: [{ id: "1" }], meta }).success).toBe(true);
    expect(listSchema(item).safeParse({ data: [] }).success).toBe(true);
  });

  it("rejects extra top-level keys", () => {
    expect(listSchema(item).safeParse({ data: [], total: 0 }).success).toBe(false);
  });
});

describe("errorSchema", () => {
  it("accepts the error envelope only", () => {
    const body = { error: { code: "CONFLICT", message: "Sudah ada", fields: { code: "x" } } };
    expect(errorSchema.safeParse(body).success).toBe(true);
    expect(errorSchema.safeParse({ ...body, status: 409 }).success).toBe(false);
  });
});
