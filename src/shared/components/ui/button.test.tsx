import { buttonVariants } from "./button";

const MIN_TAP_TARGET_CLASSES = ["h-11", "w-11"];
const SHRINKING_CLASS = /^sm:[hw]-/;

describe("buttonVariants icon size", () => {
  it("is 44×44 at every breakpoint, so tablets keep the minimum tap target", () => {
    const classNames = buttonVariants({ size: "icon" }).split(" ");

    expect(classNames).toEqual(expect.arrayContaining(MIN_TAP_TARGET_CLASSES));
    expect(classNames.filter((name) => SHRINKING_CLASS.test(name))).toEqual([]);
  });
});
