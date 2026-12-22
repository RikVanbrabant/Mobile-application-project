import { useColors } from '../theme/useColors';
import { Card } from './primitives/Card';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';
import { StyledButton } from './StyledButton';

interface ConfirmCardProps {
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading: boolean;
  error: string | undefined;
}

/** A confirmation shown on the screen itself (Alert.alert does nothing on the web). */
export function ConfirmCard({ message, confirmLabel, onConfirm, onCancel, isLoading, error }: ConfirmCardProps) {
  const colors = useColors();

  return (
    <Card>
      <Stack gap="md">
        <Text weight="medium">{message}</Text>
        {error !== undefined && <Text size="sm" weight="medium" color={colors.alert}>{error}</Text>}
        <Stack gap="sm">
          <StyledButton
            label={confirmLabel}
            variant="primary"
            size="lg"
            onPress={onConfirm}
            isLoading={isLoading}
            testID="confirm-yes-button"
          />
          <StyledButton label="Annuleren" variant="ghost" onPress={onCancel} testID="confirm-cancel-button" />
        </Stack>
      </Stack>
    </Card>
  );
}
