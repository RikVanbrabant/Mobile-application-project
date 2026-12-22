import { useMemo } from 'react';
import { Redirect, Stack } from 'expo-router';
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

  return (
    <View style={styles.container}>
      <Stack screenOptions={{ headerShown: false }} />
      <BottomNav />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.sand },
  });
}
