import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';
import { Text } from './primitives/Text';

interface InfoTileProps {
  label: string;
  value: string;
}

export function InfoTile({ label, value }: InfoTileProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.base}>
      <Text size="sm" color={colors.muted}>{label}</Text>
      <Text weight="bold">{value}</Text>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    base: {
      flex: 1,
      backgroundColor: colors.sand,
      borderRadius: 12,
      paddingVertical: 10,
      paddingHorizontal: 12,
      gap: 2,
    },
  });
}
