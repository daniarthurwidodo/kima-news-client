import { churchProfileSchema, type ChurchProfile } from "@/screens/contacts/models/churchProfile";
import { getJson } from "@/shared/data/httpClient";
import { itemSchema } from "@/shared/models/http";

const CHURCH_PROFILE_PATH = "/church-profile";

export async function fetchChurchProfile(): Promise<ChurchProfile> {
  return (await getJson(CHURCH_PROFILE_PATH, itemSchema(churchProfileSchema))).data;
}
