import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Row } from '../../../src/components/primitives/Row';
import { Screen } from '../../../src/components/primitives/Screen';
import { Stack } from '../../../src/components/primitives/Stack';
import { Text } from '../../../src/components/primitives/Text';
import { ReportDetailsCard } from '../../../src/components/ReportDetailsCard';
import { StyledButton } from '../../../src/components/StyledButton';
import { useReportStore } from '../../../src/state/useReportStore';
import { colors } from '../../../src/theme';
import { formatSeenQuestion } from '../../../src/utils/format';

export default function ReportScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const report = useReportStore((state) => state.selectedReport);
  const loadedReportId = useReportStore((state) => state.loadedReportId);
  const error = useReportStore((state) => state.reportError);
  const loadReport = useReportStore((state) => state.loadReport);

  useEffect(() => {
    if (typeof id === 'string') void loadReport(id);
  }, [id, loadReport]);

  const closeButton = (
    <StyledButton
      label="Sluiten"
      variant="ghost"
      onPress={() => router.navigate('/')}
      testID="report-close-button"
    />
  );

  // Until this report is loaded we show the empty screen for a moment (no spinner, on purpose)
  if (loadedReportId !== id) return <Screen padding="lg">{null}</Screen>;

  if (error !== undefined || report === undefined) {
    return (
      <Screen padding="lg">
        <Stack gap="lg">
          <Text color={error !== undefined ? colors.alert : colors.ink}>
            {error ?? 'Deze melding is niet meer actief.'}
          </Text>
          {closeButton}
        </Stack>
      </Screen>
    );
  }

  return (
    <Screen padding="lg">
      <Stack flex={1} justify="space-between" gap="lg">
        <Stack gap="lg">
          <Row gap="sm">
            <View style={styles.dot} />
            <Text size="sm" weight="bold" color={colors.alertDark}>
              KIND VERMIST IN {report.town.toUpperCase()}
            </Text>
          </Row>

          <Text size="xl" heading>{formatSeenQuestion(report.gender)}</Text>

          <ReportDetailsCard report={report} />
        </Stack>

        <Stack gap="sm">
          {/* what this button does comes in F04 */}
          <StyledButton label="Ik heb dit kind gezien" variant="alert" size="lg" onPress={() => {}} />
          {closeButton}
          <Text size="sm" color={colors.muted} align="center">
            De melding en foto verdwijnen zodra het kind gevonden is.
          </Text>
        </Stack>
      </Stack>
    </Screen>
  );
}

const styles = StyleSheet.create({
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.alert },
});