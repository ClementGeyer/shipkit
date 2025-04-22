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
        modulep_sm: spacing.modulePadding.sm,
        modulep_md: spacing.modulePadding.md,
        modulep_lg: spacing.modulePadding.lg,
        modulep_xl: spacing.modulePadding.xl,
        modulem_sm: spacing.moduleMargin.sm,
        modulem_md: spacing.moduleMargin.md,
        gap_sm: spacing.gap.sm,
        gap_md: spacing.gap.md,
        gap_lg: spacing.gap.lg,
        gap_xl: spacing.gap.xl,
        inline: spacing.margin.inline,
      },
      fontSize: {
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
