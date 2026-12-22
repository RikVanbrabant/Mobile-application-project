import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';
import { Text } from './primitives/Text';

interface PhotoPlaceholderProps {
  height?: number;
  label?: string;
}

export function PhotoPlaceholder({ height = 200, label = '[Foto, indien toegevoegd]' }: PhotoPlaceholderProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={[styles.base, { height }]}>
      <Text color={colors.muted}>{label}</Text>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    base: {
      borderRadius: 14,
      backgroundColor: colors.photoSoft,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: colors.photoBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}
