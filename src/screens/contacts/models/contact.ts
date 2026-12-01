import { z } from "zod";

export const contactSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  mobileNumber: z.string(),
});

export type Contact = z.output<typeof contactSchema>;
