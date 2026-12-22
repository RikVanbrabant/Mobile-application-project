export const SIGHTING_KINDS = ['seen', 'at_post'] as const;

/** `seen`: "Ik heb dit kind gezien"; `at_post`: "Kind is bij onze redderspost". */
export type SightingKind = (typeof SIGHTING_KINDS)[number];

export function isSightingKind(value: unknown): value is SightingKind {
  return SIGHTING_KINDS.some((kind) => kind === value);
}

/** A reaction on a report, as the app uses it (mapped from the `sightings` table). */
export interface Sighting {
  id: string;
  reportId: string;
  authorId: string;
  /** Filled in by the database from the author's profile, so nobody can fake it. */
  authorName: string;
  kind: SightingKind;
  /** Where and when the child was seen (empty for `at_post`). */
  message: string;
  /** Name of the lifeguard post (only for `at_post`). */
  postName: string | undefined;
  createdAt: Date;
}

/** What the app sends to create a reaction; the database fills in the author and the time. */
export interface NewSighting {
  reportId: string;
  kind: SightingKind;
  message: string;
  postName: string | undefined;
}
