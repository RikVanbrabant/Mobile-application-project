export const TOWNS = [
  'De Panne',
  'Koksijde',
  'Nieuwpoort',
  'Middelkerke',
  'Oostende',
  'Bredene',
  'De Haan',
  'Blankenberge',
  'Brugge (Zeebrugge)',
  'Knokke-Heist',
] as const;

export type Town = (typeof TOWNS)[number];

/** Used when a profile has no valid town (same as the database default). */
export const DEFAULT_TOWN: Town = 'Koksijde';

export function isTown(value: unknown): value is Town {
  return TOWNS.some((town) => town === value);
}