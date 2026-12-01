// 10.0.2.2 is the Android emulator's alias for the host machine's localhost.
const ANDROID_EMULATOR_CMS_URL = "http://10.0.2.2:3002";

export const CMS_URL = process.env.EXPO_PUBLIC_API_URL ?? ANDROID_EMULATOR_CMS_URL;

export const API_BASE_URL = `${CMS_URL}/api/v1`;
