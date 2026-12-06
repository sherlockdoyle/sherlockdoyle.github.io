export const KEY = 'Portfolio.SD';

// themes are to show off my css skills
export const themes = [
  ['null', 'dark null'],
  ['cartUnI', 'cartUnI dark'],
  ['Windows', 'Mac OS?'],
  'Neobrutalism',
  'Résumé',
  'Neon',
  'Matrix',
] as const;
export const moreThemes = [
  'undefined',
  'lighter',
  'darker',
  'Normal',
  'Antigravity',
  'Barrel Roll',
  'The roof is lava',
] as const;

type Flatten<T extends string | readonly string[]> = T extends string ? T : T[number];
export type Theme = Flatten<(typeof themes)[number]> | (typeof moreThemes)[number];
