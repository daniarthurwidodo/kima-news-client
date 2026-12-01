import { z } from "zod";

// Response shapes from docs/specs/README.md → HTTP response codes.
export const pageMetaSchema = z.object({ page: z.number(), pageSize: z.number(), total: z.number() });

export function itemSchema<Item extends z.ZodType>(item: Item) {
  return z.strictObject({ data: item });
}

export function listSchema<Item extends z.ZodType>(item: Item) {
  return z.strictObject({ data: z.array(item), meta: pageMetaSchema.optional() });
}

export const errorSchema = z.strictObject({
  error: z.object({
    code: z.string(),
    message: z.string(),
    fields: z.record(z.string(), z.string()).optional(),
  }),
});
