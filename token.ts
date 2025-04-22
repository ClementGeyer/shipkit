export const spacing = {
  xs: "1rem",
  sm: "3rem",
  md: "6rem",
  lg: "8rem",
  xl: "10rem",
  gap_xs: "0.25rem",
  gap_sm: "0.5rem",
  gap_md: "1rem",
  gap_lg: "2rem",
};

export const fontSize: Record<string, [string, string]> = {
  extraSmall: ['clamp(0.5rem, 0.25vw, 0.625rem)', '1'],
  small: ['clamp(0.625rem, 0.5vw, 0.75rem)', '1.2'],
  body: ['clamp(0.875rem, 1vw, 1rem)', '1.6'],
  sectionTitle: ['clamp(1.25rem, 1.75vw, 1.75rem)', '1.3'],
  heading: ['clamp(1.5rem, 3vw, 2.25rem)', '1.2'],
  hero: ['clamp(2rem, 4vw, 3rem)', '1.1'],
};
