/** Error messages of step 1 "Wie?"; a missing key means the field is fine. */
export interface WhoErrors {
  childName?: string;
  age?: string;
  description?: string;
}

/** "6" → 6. Undefined when the text is not a whole number from 0 to 17. */
export function parseAge(text: string): number | undefined {
  const trimmed = text.trim();
  if (!/^\d{1,2}$/.test(trimmed)) return undefined;
  const age = Number(trimmed);
  return age <= 17 ? age : undefined;
}

export function validateWho(input: { childName: string; age: string; description: string }): WhoErrors {
  const errors: WhoErrors = {};
  if (input.childName.trim() === '') errors.childName = 'Vul de voornaam in.';
  if (parseAge(input.age) === undefined) errors.age = 'Vul een leeftijd tussen 0 en 17 in.';
  if (input.description.trim() === '') errors.description = 'Beschrijf kleding en uiterlijk.';
  return errors;
}

/** True when at least one field has an error message. */
export function hasErrors(errors: WhoErrors): boolean {
  return Object.values(errors).some((message) => message !== undefined);
}