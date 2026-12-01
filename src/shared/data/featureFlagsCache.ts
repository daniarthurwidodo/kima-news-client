import AsyncStorage from "@react-native-async-storage/async-storage";
import { logger } from "@/shared/lib/logger";
import { featureFlagValuesSchema, FeatureFlagMap } from "@/shared/models/featureFlag";

const CACHE_KEY = "feature_flags_v1";

export async function readCachedFlags(): Promise<Record<string, boolean> | null> {
  try {
    const stored = await AsyncStorage.getItem(CACHE_KEY);
    if (!stored) return null;
    return featureFlagValuesSchema.parse(JSON.parse(stored));
  } catch (error) {
    logger.warn("Could not read cached feature flags", { error: String(error) });
    return null;
  }
}

export async function writeCachedFlags(flags: FeatureFlagMap): Promise<void> {
  try {
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(flags));
  } catch (error) {
    logger.warn("Could not cache feature flags", { error: String(error) });
  }
}
