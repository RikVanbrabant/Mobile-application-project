import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme';
import { useColors } from '../../theme/useColors';
import { Text } from './Text';

type Variant = 'default' | 'success' | 'warning' | 'error';

interface BadgeProps {
  label: string;
  variant?: Variant;
}

/** Text colour per variant; the background is in the styles below. */
function textColorFor(variant: Variant, colors: ThemeColors): string {
  if (variant === 'success') return colors.safe;
  if (variant === 'warning') return colors.warning;
  if (variant === 'error') return colors.alertDark;
  return colors.ink;
}

export function Badge({ label, variant = 'default' }: BadgeProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={[styles.base, styles[variant]]}>
      <Text size="sm" weight="bold" color={textColorFor(variant, colors)}>{label}</Text>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    base: {
      alignSelf: 'flex-start',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 999,
    },
    default: { backgroundColor: colors.seaSoft },
    success: { backgroundColor: colors.safeSoft },
    warning: { backgroundColor: colors.warningSoft },
    error: { backgroundColor: colors.alertSoft },
  });
}
