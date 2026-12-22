import { useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';
import { Spinner } from './primitives/Spinner';
import { Text } from './primitives/Text';

type Variant = 'primary' | 'secondary' | 'alert' | 'ghost' | 'soft';

interface StyledButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: 'md' | 'lg' | 'xl';
  subtitle?: string;
  isLoading?: boolean;
  testID?: string;
}

/** Text colour per variant: white on the orange-red and blue buttons. */
function textColorFor(variant: Variant, colors: ThemeColors): string {
  if (variant === 'primary' || variant === 'alert') return colors.onAccent;
  if (variant === 'ghost') return colors.muted;
  if (variant === 'soft') return colors.sea;
  return colors.ink;
}

export function StyledButton({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  subtitle,
  isLoading = false,
  testID,
}: StyledButtonProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const textColor = textColorFor(variant, colors);

  return (
    <Pressable
      onPress={onPress}
      disabled={isLoading}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        styles[size],
        styles[variant],
        pressed && styles.pressed,
        isLoading && styles.disabled,
      ]}
      testID={testID}
    >
      {isLoading ? (
        <Spinner size="small" color={textColor} />
      ) : (
        <>
          <Text
            size={size}
            heading={size === 'xl'}
            weight={variant === 'ghost' ? 'medium' : 'bold'}
            color={textColor}
          >
            {label}
          </Text>
          {subtitle !== undefined && (
            <Text size="sm" weight="medium" color={textColor}>{subtitle}</Text>
          )}
        </>
      )}
    </Pressable>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    base: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
    md: { height: 48, borderRadius: 14 },
    lg: { height: 60, borderRadius: 16 },
    xl: { height: 80, borderRadius: 20, gap: 2 },
    primary: { backgroundColor: colors.sea },
    alert: { backgroundColor: colors.alert },
    secondary: { borderWidth: 2, borderColor: colors.ink },
    ghost: { height: 44 },
    soft: { backgroundColor: colors.seaSoft },
    pressed: { opacity: 0.85 },
    disabled: { opacity: 0.5 },
  });
}
