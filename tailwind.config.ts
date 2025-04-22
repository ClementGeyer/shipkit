import type { Config } from "tailwindcss";
import { spacing, fontSize } from './token';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: "#101B4B",
        secondary: "#F20EC1",
        secondarydark: "#FF8CF0",
        background: "#FDF7FD",
        default: "#FFFFFF"
      },
      spacing: {
        spacing_xs: spacing.xs,
        spacing_sm: spacing.sm,
        spacing_md: spacing.md,
        spacing_lg: spacing.lg,
        spacing_xl: spacing.xl,
        gap_xs: spacing.gap_xs,
        gap_sm: spacing.gap_sm,
        gap_md: spacing.gap_md,
        gap_lg: spacing.gap_lg,
      },
      fontSize: {
        extraSmall: fontSize.extraSmall,
        small: fontSize.small,
        body: fontSize.body,
        title: fontSize.sectionTitle,
        heading: fontSize.heading,
        hero: fontSize.hero,
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        scroll: 'scroll 90s linear infinite',
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      "light",    
      "dark",
      "coffee",
      "forest",
    ],
  },
};
export default config;
