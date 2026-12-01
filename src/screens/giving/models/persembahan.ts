import { z } from "zod";

// Shape of GET /api/v1/persembahans in kima-news-cms; pic.mobileNumber arrives as +62…, accountNumber as digits only.
// pic is null when the PIC contact was deleted.
const picSchema = z.object({ name: z.string(), mobileNumber: z.string() });

export const persembahanSchema = z.object({
  id: z.string(),
  jenis: z.string(),
  pic: picSchema.nullable(),
  accountNumber: z.string(),
  bankName: z.string(),
  accountHolder: z.string(),
  sortOrder: z.number(),
});

export type Persembahan = z.output<typeof persembahanSchema>;
export type PersembahanPic = z.output<typeof picSchema>;
