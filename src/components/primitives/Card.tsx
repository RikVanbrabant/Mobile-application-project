import { useMemo } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme';
import { useColors } from '../../theme/useColors';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
}

export function Card({ children, onPress }: CardProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (onPress !== undefined) {
    return (
      <Pressable onPress={onPress} style={styles.base}>
        {children}
      </Pressable>
    );
  }

  return <View style={styles.base}>{children}</View>;
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    base: {
      backgroundColor: colors.surface,
      borderRadius: 20,
      padding: 14,
    },
  });
}