import { z } from "zod";

export const komselSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  // null when the PIC contact was deleted in the CMS; the card then hides the PIC row.
  pic: z.object({ name: z.string(), mobileNumber: z.string() }).nullable(),
  location: z.string(),
});

export type Komsel = z.output<typeof komselSchema>;
export type KomselPic = NonNullable<Komsel["pic"]>;
