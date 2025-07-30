import type { Config } from "tailwindcss";
import { spacing, fontSize, colors, borderRadius } from "./token";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        secondary: colors.secondary,
        secondarydark: colors.secondarydark,
        background: colors.background,
      },
      spacing: {
        section: spacing.section,
        element: spacing.element,
        title: spacing.title,
      },
      fontSize: {
        body: fontSize.body,
        heading: fontSize.heading,
      },
      borderRadius: borderRadius,
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 120s linear infinite",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["light", "dark", "coffee", "forest"],
  },
};

export default config;
