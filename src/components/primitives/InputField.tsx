import { useMemo } from 'react';
import { TextInput, View, StyleSheet } from 'react-native';
import { fonts, type ThemeColors } from '../../theme';
import { useColors } from '../../theme/useColors';
import { Text } from './Text';

interface InputFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  error?: string;
  keyboardType?: 'default' | 'email-address' | 'number-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words';
  /** A taller field for longer text, e.g. a description. */
  multiline?: boolean;
  testID?: string;
}

export function InputField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  error,
  keyboardType = 'default',
  autoCapitalize = 'none',
  multiline = false,
  testID,
}: InputFieldProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <Text size="sm" weight="bold">{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        multiline={multiline}
        accessibilityLabel={label}
        style={[styles.input, multiline && styles.multiline, error !== undefined && styles.inputError]}
        testID={testID}
      />
      {error !== undefined && <Text size="sm" weight="medium" color={colors.alert}>{error}</Text>}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { gap: 6 },
    input: {
      height: 48,
      paddingHorizontal: 14,
      borderRadius: 12,
      backgroundColor: colors.sand,
      borderWidth: 2,
      borderColor: colors.sand,
      fontFamily: fonts.body,
      fontSize: 16,
      color: colors.ink,
    },
    multiline: { height: 96, paddingTop: 12, textAlignVertical: 'top' },
    inputError: { borderColor: colors.alert },
  });
}