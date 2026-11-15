// Written by scripts/measure.mjs after a Lighthouse mobile run on the production build (astro preview).
// null = not measured yet; the UI then hides the lab figures instead of guessing.
export const measured = {
  "date": "2026-11-15",
  "tool": "Lighthouse 13.6.0, mobile, simulated slow 4G",
  "performance": 100,
  "accessibility": 100,
  "bestPractices": 100,
  "seo": 100,
  "lcpMs": 1069,
  "cls": 0
} as null | {
  date: string;
  tool: string;
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  lcpMs: number;
  cls: number;
};
