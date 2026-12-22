import { ScrollView, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme';

interface ScreenProps {
  children: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  scrollable?: boolean;
}

export function Screen({ children, padding = 'md', scrollable = true }: ScreenProps) {
  // Keep content below the phone's status bar (clock, battery); 0 on the web
  const insets = useSafeAreaInsets();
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

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.sand },
  container: { flex: 1, backgroundColor: colors.sand },
  content: { flexGrow: 1 },
  none: {},
  sm: { padding: 8 },
  md: { padding: 16 },
  lg: { padding: 20 },
});