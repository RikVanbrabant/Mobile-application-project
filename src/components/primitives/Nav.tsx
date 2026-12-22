import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme';
import { useColors } from '../../theme/useColors';

interface NavProps {
  children: React.ReactNode;
}

export function Nav({ children }: NavProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return <View style={styles.base}>{children}</View>;
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    base: {
      flexDirection: 'row',
      backgroundColor: colors.surface,
      borderTopWidth: 1,
      borderTopColor: colors.line,
    },
  });
}