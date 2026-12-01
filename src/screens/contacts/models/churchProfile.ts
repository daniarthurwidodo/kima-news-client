import { z } from "zod";

// null = not set; the card hides it.
export const churchProfileSchema = z.object({
  name: z.string(),
  logoUrl: z.string().nullable(),
  address: z.string().nullable(),
  mapsUrl: z.string().nullable(),
  youtubeUrl: z.string().nullable(),
  instagramUrl: z.string().nullable(),
  facebookUrl: z.string().nullable(),
  websiteUrl: z.string().nullable(),
  whatsappNumber: z.string().nullable(),
});

export type ChurchProfile = z.output<typeof churchProfileSchema>;
