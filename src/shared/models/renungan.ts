import { z } from "zod";

export const renunganSchema = z.object({
  id: z.string(),
  date: z.string(),
  judul: z.string(),
  ayat: z.string(),
  isiAyat: z.string(),
  deskripsi: z.string(),
  imageUrl: z.string().nullable(),
});

export type Renungan = z.output<typeof renunganSchema>;
