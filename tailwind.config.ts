import type { Config } from "tailwindcss";
import { spacing, fontSize } from "./token";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#101B4B",
        secondary: "#F20EC1",
        secondarydark: "#FF8CF0",
        background: "#FFFFFF",
      },
      spacing: {
        section: spacing.section,
        element: spacing.element,
        cta: spacing.cta,
      },
      fontSize: {
        body: fontSize.body,
        heading: fontSize.heading,
      },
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
