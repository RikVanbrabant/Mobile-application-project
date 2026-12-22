import { useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';
import { Row } from './primitives/Row';
import { Text } from './primitives/Text';

export interface ChoiceOption<T extends string | number> {
  value: T;
  label: string;
}

interface ChoiceChipsProps<T extends string | number> {
  options: readonly ChoiceOption<T>[];
  selected: T | undefined;
  onSelect: (value: T) => void;
  /** When given, tapping the chosen option again clears the choice. */
  onClear?: () => void;
  /** Each chip gets the test ID `<prefix>-<value>`, e.g. "report-gender-meisje". */
  testIDPrefix: string;
}

/** A row of buttons of which one can be chosen, e.g. "Meisje" / "Jongen". */
export function ChoiceChips<T extends string | number>({
  options,
  selected,
  onSelect,
  onClear,
  testIDPrefix,
}: ChoiceChipsProps<T>) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Row gap="sm" wrap>
      {options.map((option) => {
        const isSelected = option.value === selected;
        return (
          <Pressable
            key={String(option.value)}
            onPress={() => {
              if (isSelected && onClear !== undefined) onClear();
              else onSelect(option.value);
            }}
            accessibilityRole="radio"
            aria-checked={isSelected}
            testID={`${testIDPrefix}-${option.value}`}
            style={({ pressed }) => [styles.chip, isSelected && styles.chipSelected, pressed && styles.pressed]}
          >
            <Text weight={isSelected ? 'bold' : 'medium'} color={isSelected ? colors.onAccent : colors.ink}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </Row>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    chip: {
      minHeight: 44,
      paddingHorizontal: 16,
      borderRadius: 999,
      borderWidth: 2,
      borderColor: colors.sand,
      backgroundColor: colors.sand,
      alignItems: 'center',
      justifyContent: 'center',
    },
    chipSelected: { backgroundColor: colors.sea, borderColor: colors.sea },
    pressed: { opacity: 0.85 },
  });
}
