import { useState } from 'react';
import { useColors } from '../theme/useColors';
import { Card } from './primitives/Card';
import { InputField } from './primitives/InputField';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';
import { StyledButton } from './StyledButton';

interface SightingFormProps {
  label: string;
  placeholder: string;
  multiline?: boolean;
  /** Shown below the field when "Versturen" is pressed with an empty field. */
  emptyError: string;
  isSending: boolean;
  sendError: string | undefined;
  onSubmit: (text: string) => void;
  onCancel: () => void;
  inputTestID: string;
  submitTestID: string;
}

/** Inline form with one field, "Versturen" and "Annuleren" (reactions on screen 5). */
export function SightingForm({
  label,
  placeholder,
  multiline = false,
  emptyError,
  isSending,
  sendError,
  onSubmit,
  onCancel,
  inputTestID,
  submitTestID,
}: SightingFormProps) {
  const colors = useColors();
  const [text, setText] = useState('');
  const [error, setError] = useState<string | undefined>(undefined);

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (trimmed === '') {
      setError(emptyError);
      return;
    }
    setError(undefined);
    onSubmit(trimmed);
  };

  return (
    <Card>
      <Stack gap="md">
        <InputField
          label={label}
          value={text}
          onChangeText={setText}
          placeholder={placeholder}
          multiline={multiline}
          autoCapitalize="sentences"
          error={error}
          testID={inputTestID}
        />
        {sendError !== undefined && <Text size="sm" weight="medium" color={colors.alert}>{sendError}</Text>}
        <Stack gap="sm">
          <StyledButton
            label="Versturen"
            variant="alert"
            onPress={handleSubmit}
            isLoading={isSending}
            testID={submitTestID}
          />
          <StyledButton label="Annuleren" variant="ghost" onPress={onCancel} testID="sighting-cancel-button" />
        </Stack>
      </Stack>
    </Card>
  );
}
