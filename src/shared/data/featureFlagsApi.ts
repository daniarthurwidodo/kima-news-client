import { getJson } from "@/shared/data/httpClient";
import { featureFlagValuesSchema } from "@/shared/models/featureFlag";
import { itemSchema } from "@/shared/models/http";

const FLAGS_PATH = "/feature-flags";

export async function fetchFeatureFlags(): Promise<Record<string, boolean>> {
  const body = await getJson(FLAGS_PATH, itemSchema(featureFlagValuesSchema));
  return body.data;
}
