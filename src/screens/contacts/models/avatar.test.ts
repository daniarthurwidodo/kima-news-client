import { AVATAR_BACKGROUNDS, avatarBackgroundOf, initialsOf } from "./avatar";

describe("initialsOf", () => {
  it.each([
    ["Pdt. Daniel Situmorang", "DS"],
    ["pdt. daniel situmorang", "DS"],
    ["PNT. Andi Wijaya", "AW"],
    ["Ibu Maria Ulfa Sari", "MU"],
    ["Bpk. Pnt. Andi Wijaya", "AW"],
    ["Ev. Yohanes", "Y"],
    ["Sdri. Ani", "A"],
    ["Sdr.  Budi   Santoso ", "BS"],
    ["Budi", "B"],
    ["Ibuk Rina", "IR"],
    ["Ibu", "?"],
    ["   ", "?"],
    ["", "?"],
    ["😀 Budi", "😀B"],
    ["Élodie Ñuñez", "ÉÑ"],
  ])("%j → %j", (name, initials) => {
    expect(initialsOf(name)).toBe(initials);
  });
});

describe("avatarBackgroundOf", () => {
  it("gives the same name the same colour (AC-12)", () => {
    expect(avatarBackgroundOf("Pdt. Daniel Situmorang")).toBe(avatarBackgroundOf("Pdt. Daniel Situmorang"));
    expect(avatarBackgroundOf("")).toBe(avatarBackgroundOf(""));
  });

  it("always picks from the palette and uses more than one colour", () => {
    const names = ["Ani", "Budi", "Citra", "Daniel", "Eka", "Fajar", "Gita", "Hana", "Indra", "Joko"];
    const picked = new Set(names.map(avatarBackgroundOf));

    picked.forEach((background) => expect(AVATAR_BACKGROUNDS).toContain(background));
    expect(picked.size).toBeGreaterThan(1);
  });
});
