import { useMemo } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';
import { TOWNS, type Town } from '../types/Town';
import { Icon } from './primitives/Icon';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';

interface TownSheetProps {
  visible: boolean;
  selected: Town;
  onSelect: (town: Town) => void;
  onClose: () => void;
}

/** "Brugge (Zeebrugge)" → "brugge-zeebrugge", used in test IDs. */
function toTestId(town: Town): string {
  return town.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
}

/** A list of the ten coastal towns that slides up from the bottom of the screen. */
export function TownSheet({ visible, selected, onSelect, onClose }: TownSheetProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        {/* Tapping the dimmed area above the sheet closes it without changes */}
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Sluiten"
          testID="town-sheet-backdrop"
        />
        <View style={[styles.sheet, { paddingBottom: 20 + insets.bottom }]}>
          <View style={styles.handle} />
          <Stack gap="md">
            <Text size="lg" heading>Kies je kustgemeente</Text>
            <View>
              {TOWNS.map((town) => {
                const isSelected = town === selected;
                return (
                  <Pressable
                    key={town}
                    onPress={() => onSelect(town)}
                    accessibilityRole="radio"
                    aria-checked={isSelected}
                    testID={`town-option-${toTestId(town)}`}
                    style={({ pressed }) => [
                      styles.option,
                      isSelected && styles.optionSelected,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text weight={isSelected ? 'bold' : 'medium'} color={isSelected ? colors.sea : colors.ink}>
                      {town}
                    </Text>
                    {isSelected && <Icon name="checkmark-circle" size={22} color={colors.sea} />}
                  </Pressable>
                );
              })}
            </View>
          </Stack>
        </View>
      </View>
    </Modal>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: colors.overlay,
    },
    backdrop: { flex: 1 },
    sheet: {
      backgroundColor: colors.surface,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingHorizontal: 20,
      paddingTop: 10,
    },
    handle: {
      alignSelf: 'center',
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.line,
      marginBottom: 14,
    },
    option: {
      minHeight: 48,
      paddingHorizontal: 14,
      borderRadius: 12,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    optionSelected: { backgroundColor: colors.seaSoft },
    pressed: { backgroundColor: colors.sand },
  });
}
