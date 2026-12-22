import { useMemo } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ThemeColors } from '../../theme';
import { useColors } from '../../theme/useColors';

interface ScreenProps {
  children: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  scrollable?: boolean;
}

export function Screen({ children, padding = 'md', scrollable = true }: ScreenProps) {
  // Keep content below the phone's status bar (clock, battery); 0 on the web
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const safeTop = { paddingTop: insets.top };

  if (!scrollable) {
    return (
      <View style={[styles.container, safeTop]}>
        <View style={[styles.content, styles[padding]]}>{children}</View>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.scroll, safeTop]} contentContainerStyle={[styles.content, styles[padding]]}>
      {children}
    </ScrollView>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    scroll: { flex: 1, backgroundColor: colors.sand },
    container: { flex: 1, backgroundColor: colors.sand },
    content: { flexGrow: 1 },
    none: {},
    sm: { padding: 8 },
    md: { padding: 16 },
    lg: { padding: 20 },
  });
}