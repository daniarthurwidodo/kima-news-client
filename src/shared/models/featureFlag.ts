import { z } from "zod";

// Keys must match FEATURE_FLAG in kima-news-cms and the rows in feature_flags.
export const FEATURE_FLAG = {
  RENUNGAN: "renungan",
  PRAYER_REQUEST: "prayer_request",
  KOMSEL: "komsel",
  PERSEMBAHAN: "persembahan",
  RESOURCES: "resources",
  CONTACTS: "contacts",
} as const;

export type FeatureFlagKey = (typeof FEATURE_FLAG)[keyof typeof FEATURE_FLAG];
export type FeatureFlagMap = Record<FeatureFlagKey, boolean>;

export const featureFlagValuesSchema = z.record(z.string(), z.boolean());

const FLAG_KEYS = Object.values(FEATURE_FLAG);

// Fail open: with nothing known every feature shows, and the server still blocks disabled endpoints.
export const DEFAULT_FLAGS = Object.fromEntries(FLAG_KEYS.map((key) => [key, true])) as FeatureFlagMap;

// A tab shows while any of its features is on. Home has none, so it never hides.
export const TAB_FEATURES = {
  community: [FEATURE_FLAG.KOMSEL, FEATURE_FLAG.PRAYER_REQUEST],
  giving: [FEATURE_FLAG.PERSEMBAHAN],
  resources: [FEATURE_FLAG.RESOURCES],
  contacts: [FEATURE_FLAG.CONTACTS],
};

export function resolveFlags(previous: FeatureFlagMap, incoming: Record<string, boolean>): FeatureFlagMap {
  return Object.fromEntries(FLAG_KEYS.map((key) => [key, incoming[key] ?? previous[key]])) as FeatureFlagMap;
}

export function isAnyEnabled(flags: FeatureFlagMap, features?: FeatureFlagKey[]): boolean {
  return !features || features.some((key) => flags[key]);
}
