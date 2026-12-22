import { useColorScheme } from 'react-native';
import { useThemeStore } from '../state/useThemeStore';
import { darkColors, lightColors, type ThemeColors } from './index';

/** True when the dark palette is active: "Donker", or "Systeem" on a device in dark mode. */
export function useIsDark(): boolean {
  const preference = useThemeStore((state) => state.preference);
  const isLoaded = useThemeStore((state) => state.isLoaded);
  const scheme = useColorScheme();

  // Light until the stored choice is read: the static web HTML is rendered light,
  // and the first render in the browser must match it
  if (!isLoaded) return false;
  if (preference === 'system') return scheme === 'dark';
  return preference === 'dark';
}

/** The colours of the active theme. Components call this instead of importing a fixed palette. */
export function useColors(): ThemeColors {
  return useIsDark() ? darkColors : lightColors;
}
