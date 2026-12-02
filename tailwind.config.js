const { hairlineWidth } = require("nativewind/theme");

const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const pair = (name) => ({ DEFAULT: token(name), foreground: token(`${name}-foreground`) });

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: token("background"),
        foreground: token("foreground"),
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        card: pair("card"),
        popover: pair("popover"),
        primary: pair("primary"),
        secondary: pair("secondary"),
        muted: pair("muted"),
        accent: pair("accent"),
        destructive: pair("destructive"),
        brand: { DEFAULT: token("brand"), strong: token("brand-strong") },
        "text-secondary": token("text-secondary"),
        highlight: token("highlight"),
        disabled: token("disabled"),
        avatar: {
          foreground: token("avatar-foreground"),
          teal: token("avatar-teal"),
          green: token("avatar-green"),
          blue: token("avatar-blue"),
          purple: token("avatar-purple"),
          orange: token("avatar-orange"),
          pink: token("avatar-pink"),
        },
      },
      borderRadius: { sm: "8px", md: "12px", lg: "12px", xl: "12px", "2xl": "24px" },
      borderWidth: { hairline: hairlineWidth() },
      fontFamily: {
        nunito: ["Nunito_400Regular"],
        "nunito-semibold": ["Nunito_600SemiBold"],
        "nunito-bold": ["Nunito_700Bold"],
        "nunito-extrabold": ["Nunito_800ExtraBold"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
