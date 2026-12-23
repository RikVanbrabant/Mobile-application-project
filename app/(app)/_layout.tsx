import { useMemo } from 'react';
import { Redirect, Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { BottomNav } from '../../src/components/BottomNav';
import { useAuthStore } from '../../src/state/useAuthStore';
import type { ThemeColors } from '../../src/theme';
import { useColors } from '../../src/theme/useColors';

export default function AppLayout() {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isInitializing = useAuthStore((state) => state.isInitializing);

  if (isInitializing) return <View style={styles.container} />;

  if (!isAuthenticated) return <Redirect href="/login" />;

  // A tab navigator, because the app has a tab bar: switching tabs only shows or hides screens,
  // instead of stacking new screens on top of each other (which could leave a blank screen on Android).
  // detachInactiveScreens={false}: hidden screens stay ordinary views, no native screen detaching.
  return (
    <Tabs
      tabBar={() => <BottomNav />}
      backBehavior="history"
      detachInactiveScreens={false}
      screenOptions={{ headerShown: false, sceneStyle: styles.container }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="mijn-meldingen" />
      <Tabs.Screen name="instellingen" />
      <Tabs.Screen name="melding/[id]" />
      <Tabs.Screen name="melden/index" />
      <Tabs.Screen name="melden/waar" />
    </Tabs>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.sand },
  });
}