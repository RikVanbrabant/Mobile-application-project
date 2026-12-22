import { useEffect } from 'react';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import Ionicons from '@expo/vector-icons/Ionicons';
import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque';
import { DMSans_400Regular, DMSans_500Medium, DMSans_700Bold } from '@expo-google-fonts/dm-sans';
import { useAuthStore } from '../src/state/useAuthStore';
import { useThemeStore } from '../src/state/useThemeStore';
import { useIsDark } from '../src/theme/useColors';

export default function RootLayout() {
  useFonts({
    // The icon font: Expo Go has it built in, but our own APK must load it itself
    ...Ionicons.font,
    BricolageGrotesque_800ExtraBold,
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });
  const initialize = useAuthStore((state) => state.initialize);
  const loadPreference = useThemeStore((state) => state.loadPreference);
  const isDark = useIsDark();

  useEffect(() => {
    void initialize();
    void loadPreference();
  }, [initialize, loadPreference]);

  return (
    <SafeAreaProvider>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Slot />
    </SafeAreaProvider>
  );
}