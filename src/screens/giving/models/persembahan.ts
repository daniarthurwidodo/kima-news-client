import { z } from "zod";

// Shape of GET /api/v1/persembahans in kima-news-cms; picPhone arrives as +62…, accountNumber as digits only.
export const persembahanSchema = z.object({
  id: z.string(),
  jenis: z.string(),
  pic: z.string(),
  picPhone: z.string(),
  accountNumber: z.string(),
  bankName: z.string(),
  accountHolder: z.string(),
  sortOrder: z.number(),
});

export type Persembahan = z.output<typeof persembahanSchema>;
