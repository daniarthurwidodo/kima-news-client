import AsyncStorage from "@react-native-async-storage/async-storage";
import { DEFAULT_FLAGS } from "@/shared/models/featureFlag";
import { readCachedFlags, writeCachedFlags } from "./featureFlagsCache";

jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

describe("featureFlagsCache", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("returns null when nothing was cached", async () => {
    await expect(readCachedFlags()).resolves.toBeNull();
  });

  it("stores the flags under feature_flags_v1", async () => {
    const flags = { ...DEFAULT_FLAGS, contacts: false };
    await writeCachedFlags(flags);

    expect(await AsyncStorage.getItem("feature_flags_v1")).toContain('"contacts":false');
    await expect(readCachedFlags()).resolves.toEqual(flags);
  });

  it.each(["not json", '{"contacts":"no"}', "[]"])("ignores the corrupt value %s", async (value) => {
    await AsyncStorage.setItem("feature_flags_v1", value);
    await expect(readCachedFlags()).resolves.toBeNull();
  });

  it("never throws when storage fails", async () => {
    jest.spyOn(AsyncStorage, "getItem").mockRejectedValueOnce(new Error("disk"));
    jest.spyOn(AsyncStorage, "setItem").mockRejectedValueOnce(new Error("disk"));

    await expect(readCachedFlags()).resolves.toBeNull();
    await expect(writeCachedFlags(DEFAULT_FLAGS)).resolves.toBeUndefined();
  });
});
