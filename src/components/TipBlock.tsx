import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';
import { Text } from './primitives/Text';

interface TipBlockProps {
  text: string;
}

/** Light blue block with a tip (screen 4). */
export function TipBlock({ text }: TipBlockProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.block}>
      <Text weight="medium" color={colors.sea}>{text}</Text>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    block: { backgroundColor: colors.seaSoft, borderRadius: 20, padding: 14 },
  });
}
