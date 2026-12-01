import { z } from "zod";
import { postJson } from "@/shared/data/httpClient";
import { itemSchema } from "@/shared/models/http";
import type { PrayerRequestPayload } from "../models/prayerRequest";

const PRAYER_REQUESTS_PATH = "/prayer-requests";
const createdSchema = itemSchema(z.object({ id: z.string() }));

export async function submitPrayerRequest(payload: PrayerRequestPayload) {
  return (await postJson(PRAYER_REQUESTS_PATH, payload, createdSchema)).data;
}
