const MAX_INITIALS = 2;
const NO_INITIALS = "?";
const TITLES = new Set(["pdt.", "pnt.", "ev.", "bpk.", "ibu", "sdr.", "sdri."]);
const HASH_MULTIPLIER = 31;

// Full class names so Tailwind finds them; the colours are theme tokens in global.css.
export const AVATAR_BACKGROUNDS = [
  "bg-avatar-teal",
  "bg-avatar-green",
  "bg-avatar-blue",
  "bg-avatar-purple",
  "bg-avatar-orange",
  "bg-avatar-pink",
] as const;

export type AvatarBackground = (typeof AVATAR_BACKGROUNDS)[number];

export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const firstNameIndex = words.findIndex((word) => !TITLES.has(word.toLowerCase()));
  if (firstNameIndex < 0) return NO_INITIALS;
  return words
    .slice(firstNameIndex, firstNameIndex + MAX_INITIALS)
    // Array.from splits by code point, so an emoji or other astral character stays whole.
    .map((word) => Array.from(word)[0].toUpperCase())
    .join("");
}

export function avatarBackgroundOf(name: string): AvatarBackground {
  let hash = 0;
  for (const character of name) {
    hash = (hash * HASH_MULTIPLIER + character.charCodeAt(0)) % AVATAR_BACKGROUNDS.length;
  }
  return AVATAR_BACKGROUNDS[hash];
}
