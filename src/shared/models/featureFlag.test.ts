import { DEFAULT_FLAGS, isAnyEnabled, resolveFlags, TAB_FEATURES } from "./featureFlag";

describe("resolveFlags", () => {
  it("applies known keys and ignores unknown ones", () => {
    const flags = resolveFlags(DEFAULT_FLAGS, { persembahan: false, mystery: false });
    expect(flags).toEqual({ ...DEFAULT_FLAGS, persembahan: false });
  });

  it("keeps the previous value for a missing key", () => {
    const previous = { ...DEFAULT_FLAGS, contacts: false };
    expect(resolveFlags(previous, {}).contacts).toBe(false);
  });

  it("starts with every feature on", () => {
    expect(Object.values(DEFAULT_FLAGS)).toEqual(Array(6).fill(true));
  });
});

describe("isAnyEnabled", () => {
  it("keeps Community while one of its features is on", () => {
    const oneOff = { ...DEFAULT_FLAGS, komsel: false };
    const bothOff = { ...oneOff, prayer_request: false };
    expect(isAnyEnabled(oneOff, TAB_FEATURES.community)).toBe(true);
    expect(isAnyEnabled(bothOff, TAB_FEATURES.community)).toBe(false);
  });

  it("always allows something without a feature", () => {
    expect(isAnyEnabled(DEFAULT_FLAGS, undefined)).toBe(true);
  });
});
