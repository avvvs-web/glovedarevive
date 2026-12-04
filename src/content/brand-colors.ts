/**
 * Brand colours for contexts that cannot read CSS custom properties (the
 * generated Open Graph image). Mirrors the tokens in src/app/tokens.css, converted to hex because the
 * image renderer cannot read oklch(): ink is oklch(24.2% 0.011 254), teal is oklch(83.4% 0.037 219).
 */
export const brandColors = {
  ink: "#1c2025",
  teal: "#afcfd9",
} as const;
