import { komselSchema, type Komsel } from "@/screens/community/models/komsel";
import { getJson } from "@/shared/data/httpClient";
import { listSchema } from "@/shared/models/http";

const KOMSELS_PATH = "/komsels";

export async function fetchKomsels(): Promise<Komsel[]> {
  return (await getJson(KOMSELS_PATH, listSchema(komselSchema))).data;
}
