/** Every colour the app uses; the light and dark palettes have exactly the same keys. */
export type ThemeColors = {
  /** Screen background, input background, info tiles */
  sand: string;
  /** Main text */
  ink: string;
  /** Secondary text, inactive menu items */
  muted: string;
  /** Cards, bottom menu, bottom sheet */
  surface: string;
  /** Text and icons on orange-red or blue backgrounds */
  onAccent: string;
  alert: string;
  alertDark: string;
  alertSoft: string;
  sea: string;
  seaSoft: string;
  photo: string;
  photoSoft: string;
  photoBorder: string;
  line: string;
  overlay: string;
  safe: string;
  safeSoft: string;
  /** Text of the badge "warning" (e.g. "Admin") */
  warning: string;
  /** Background of the badge "warning" */
  warningSoft: string;
};

export const lightColors: ThemeColors = {
  sand: '#F6F1E7',
  ink: '#15253A',
  muted: '#5B6572',
  surface: '#FFFFFF',
  onAccent: '#FFFFFF',
  alert: '#C2410C',
  alertDark: '#9A330A',
  alertSoft: '#FBE3D6',
  sea: '#1F5F8B',
  seaSoft: '#E4EEF5',
  photo: '#DCCDB0',
  photoSoft: '#EFE3CB',
  photoBorder: '#CDBB98',
  line: '#E6DFD2',
  overlay: 'rgba(21, 37, 58, 0.4)',
  safe: '#166534',
  safeSoft: '#D1FAE5',
  warning: '#92400E',
  warningSoft: '#FEF3C7',
};

export const darkColors: ThemeColors = {
  sand: '#0F1A28',
  ink: '#F1ECE2',
  muted: '#A3ACB8',
  surface: '#1B2A3D',
  onAccent: '#FFFFFF',
  alert: '#D9541C',
  alertDark: '#F59E6B',
  alertSoft: '#4A2414',
  sea: '#5FA3D6',
  seaSoft: '#1E3A52',
  photo: '#3A3328',
  photoSoft: '#2A251D',
  photoBorder: '#5A4E3A',
  line: '#2A3A4F',
  overlay: 'rgba(0, 0, 0, 0.6)',
  safe: '#86EFAC',
  safeSoft: '#14532D',
  warning: '#FCD34D',
  warningSoft: '#4A3B12',
};

/** "Systeem" follows the device, "Licht" and "Donker" are fixed. */
export type ThemePreference = 'system' | 'light' | 'dark';

export const fonts = {
  heading: 'BricolageGrotesque_800ExtraBold',
  body: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  bodyBold: 'DMSans_700Bold',
} as const;
