import { router } from 'expo-router';
import { Screen } from '../../../src/components/primitives/Screen';
import { Stack } from '../../../src/components/primitives/Stack';
import { Text } from '../../../src/components/primitives/Text';
import { StyledButton } from '../../../src/components/StyledButton';
import { colors } from '../../../src/theme';

// Temporary: the fields of step 2 and sending the report come in step C
export default function ReportWhereScreen() {
  return (
    <Screen padding="lg">
      <Stack gap="lg">
        <Stack>
          <Text size="sm" weight="bold" color={colors.alertDark}>Stap 2 van 2</Text>
          <Text size="xl" heading>Waar?</Text>
        </Stack>
        <StyledButton label="Terug" variant="ghost" onPress={() => router.back()} testID="report-back-button" />
      </Stack>
    </Screen>
  );
}