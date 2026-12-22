import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';
import { Icon } from './primitives/Icon';
import { Text } from './primitives/Text';

interface SelectFieldProps {
  label: string;
  value: string;
  onPress: () => void;
  testID?: string;
}

/** Looks like an InputField, but opens a picker (e.g. the TownSheet) when tapped. */
export function SelectField({ label, value, onPress, testID }: SelectFieldProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <Text size="sm" weight="bold">{label}</Text>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value}`}
        testID={testID}
        style={({ pressed }) => [styles.field, pressed && styles.pressed]}
      >
        <Text size="lg">{value}</Text>
        <Icon name="chevron-down" size={20} color={colors.muted} />
      </Pressable>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { gap: 6 },
    field: {
      height: 48,
      paddingHorizontal: 14,
      borderRadius: 12,
      backgroundColor: colors.sand,
      borderWidth: 2,
      borderColor: colors.sand,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    pressed: { opacity: 0.85 },
  });
}
