import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';
import { Text } from './primitives/Text';

interface TipBlockProps {
  text: string;
}

/** Light blue block with a tip (screen 4). */
export function TipBlock({ text }: TipBlockProps) {
  return (
    <View style={styles.block}>
      <Text weight="medium" color={colors.sea}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { backgroundColor: colors.seaSoft, borderRadius: 20, padding: 14 },
});
