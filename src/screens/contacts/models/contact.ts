import { z } from "zod";

export const contactSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  mobileNumber: z.string(),
  // null = no photo; the card draws the initials avatar. A missing field (older server) reads as null too.
  photoUrl: z.string().nullable().default(null),
});

export type Contact = z.output<typeof contactSchema>;
