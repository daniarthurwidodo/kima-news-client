import { z } from "zod";

export const komselSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  pic: z.string(),
  location: z.string(),
});

export type Komsel = z.output<typeof komselSchema>;
