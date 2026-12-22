import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type { ThemePreference } from '../theme';

const THEME_KEY = 'strandmaatje.theme';

const THEME_PREFERENCES: readonly ThemePreference[] = ['system', 'light', 'dark'];

function isThemePreference(value: unknown): value is ThemePreference {
  return THEME_PREFERENCES.some((preference) => preference === value);
}

// The static web build renders in Node, where there is no storage (same guard as supabaseClient.ts)
const isServer = Platform.OS === 'web' && typeof window === 'undefined';

/** The theme chosen on this device; "system" when nothing (or something unknown) is stored. */
export async function loadThemePreference(): Promise<ThemePreference> {
  if (isServer) return 'system';
  const stored = await AsyncStorage.getItem(THEME_KEY);
  return isThemePreference(stored) ? stored : 'system';
}

/** Stores the theme on this device (not in the profile: it is a choice per device). */
export async function saveThemePreference(preference: ThemePreference): Promise<void> {
  if (isServer) return;
  await AsyncStorage.setItem(THEME_KEY, preference);
}
