import { getJson } from "@/shared/data/httpClient";
import { listSchema } from "@/shared/models/http";
import { Persembahan, persembahanSchema } from "../models/persembahan";

const PERSEMBAHANS_PATH = "/persembahans";

export async function fetchPersembahans(): Promise<Persembahan[]> {
  return (await getJson(PERSEMBAHANS_PATH, listSchema(persembahanSchema))).data;
}
