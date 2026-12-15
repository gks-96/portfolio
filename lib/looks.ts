export const looks = [
  {
    slug: "editorial",
    name: "Editorial",
    mood: "Warm paper and serif headlines, set like a magazine.",
    bestFor: "A calm, literary page.",
    swatches: ["#f3efe6", "#1a1814", "#6e2f2a"],
  },
  {
    slug: "ink",
    name: "Ink",
    mood: "Near-black canvas, brass type, and a fixed side rail.",
    bestFor: "A precise, after-dark page.",
    swatches: ["#0c0c0b", "#ece7df", "#c6a15b"],
  },
  {
    slug: "atelier",
    name: "Atelier",
    mood: "Soft studio light, a large serif sentence, and image-led projects.",
    bestFor: "A quiet, personal page.",
    swatches: ["#f6f5f2", "#1c1c1a", "#2f4f4a"],
  },
  {
    slug: "signal",
    name: "Signal",
    mood: "Swiss grid, black rules, and one red accent.",
    bestFor: "A sharp, modern page.",
    swatches: ["#ffffff", "#0a0a0a", "#d63c30"],
  },
] as const;

export type LookSlug = (typeof looks)[number]["slug"];
