export interface Tone {
  /** Panel colour, taken from the product's own interface. */
  bg: string;
  /** Text on that panel (checked for 4.5:1 or more, also at 82% opacity). */
  ink: string;
}

/** `dark` is only needed when the panel is too bright for the dark theme. */
export const tones: Record<string, Tone & { dark?: Tone }> = {
  chatapp: { bg: "#0f4468", ink: "#eef7fd" },
  "el-impostor": { bg: "#d3ef7e", ink: "#1b1d10", dark: { bg: "#34430f", ink: "#ecfbbd" } },
  "salon-saas": { bg: "#4c213d", ink: "#fdf3e4" },
  "salon-manager": { bg: "#c5e2e4", ink: "#10343b", dark: { bg: "#17474f", ink: "#e0f4f5" } },
};

const fallback = tones["salon-manager"];

/** Inline custom properties that colour a project's panel in both themes. */
export function toneStyle(slug: string): string {
  const light = tones[slug] ?? fallback;
  const dark = light.dark ?? light;
  return `--tone-bg:light-dark(${light.bg},${dark.bg});--tone-ink:light-dark(${light.ink},${dark.ink})`;
}
