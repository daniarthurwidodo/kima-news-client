import { z } from "zod";

// Limits match kima-news-cms features/prayerRequests/models/prayerRequest.ts.
export const MAX_JUDUL_LENGTH = 150;
export const MAX_DESKRIPSI_LENGTH = 1000;

export type PrayerRequestForm = {
  judul: string;
  deskripsi: string;
  // Honeypot: hidden from people. Bots fill it, and the server drops the request.
  website: string;
};
export type PrayerRequestField = keyof PrayerRequestForm;
export type PrayerRequestFieldErrors = Partial<Record<PrayerRequestField, string>>;
export type PrayerRequestPayload = PrayerRequestForm;

export const EMPTY_PRAYER_REQUEST_FORM: PrayerRequestForm = { judul: "", deskripsi: "", website: "" };

const prayerRequestSchema = z.object({
  judul: z.string().trim()
    .min(1, "Judul wajib diisi")
    .max(MAX_JUDUL_LENGTH, `Judul maksimal ${MAX_JUDUL_LENGTH} karakter`),
  deskripsi: z.string().trim()
    .min(1, "Deskripsi wajib diisi")
    .max(MAX_DESKRIPSI_LENGTH, `Deskripsi maksimal ${MAX_DESKRIPSI_LENGTH} karakter`),
});

export function validatePrayerRequestForm(form: PrayerRequestForm): PrayerRequestFieldErrors {
  const result = prayerRequestSchema.safeParse(form);
  if (result.success) return {};
  return Object.fromEntries(result.error.issues.map((issue) => [issue.path[0], issue.message]));
}

export function buildPrayerRequestPayload(form: PrayerRequestForm): PrayerRequestPayload {
  return { judul: form.judul.trim(), deskripsi: form.deskripsi.trim(), website: form.website };
}
