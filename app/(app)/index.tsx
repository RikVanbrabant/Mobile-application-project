import { useCallback, useState } from 'react';
import { Linking, Pressable, StyleSheet } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Card } from '../../src/components/primitives/Card';
import { Row } from '../../src/components/primitives/Row';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { ReportListItem } from '../../src/components/ReportListItem';
import { StyledButton } from '../../src/components/StyledButton';
import { TownSheet } from '../../src/components/TownSheet';
import { useAuthStore } from '../../src/state/useAuthStore';
import { useReportStore } from '../../src/state/useReportStore';
import { useColors } from '../../src/theme/useColors';
import { DEFAULT_TOWN } from '../../src/types/Town';
import { formatReportSubtitle, formatReportTitle } from '../../src/utils/format';

export default function HomeScreen() {
  const colors = useColors();

  const town = useAuthStore((state) => state.user?.town ?? DEFAULT_TOWN);
  const townError = useAuthStore((state) => state.townError);
  const changeTown = useAuthStore((state) => state.changeTown);
  const [isTownSheetOpen, setIsTownSheetOpen] = useState(false);
  const reports = useReportStore((state) => state.reports);
  const isLoading = useReportStore((state) => state.isLoading);
  const error = useReportStore((state) => state.error);
  const loadActiveReports = useReportStore((state) => state.loadActiveReports);

  // Reload every time the start screen comes into view (e.g. after closing a report)
  useFocusEffect(
    useCallback(() => {
      void loadActiveReports(town);
    }, [loadActiveReports, town]),
  );

  return (
    <Screen padding="lg">
      <Stack flex={1} justify="space-between" gap="lg">
        <Stack gap="lg">
          <Stack>
            <Text size="xl" heading>Strandmaatje</Text>
            <Text color={colors.muted}>Samen vermiste kinderen terugvinden aan de kust</Text>
          </Stack>

          <Card>
            <Stack gap="sm">
              <Row justify="space-between">
                <Stack>
                  <Text size="sm" color={colors.muted}>Jouw kustgemeente</Text>
                  <Text size="lg" weight="bold">{town}</Text>
                </Stack>
                <StyledButton
                  label="Wijzigen"
                  variant="soft"
                  onPress={() => setIsTownSheetOpen(true)}
                  testID="town-change-button"
                />
              </Row>
              {townError !== undefined && <Text size="sm" color={colors.alert}>{townError}</Text>}
            </Stack>
          </Card>

          <Stack gap="sm">
            <Text size="lg" weight="bold">Actieve meldingen in {town}</Text>
            {error !== undefined && <Text color={colors.alert}>{error}</Text>}
            {error === undefined && !isLoading && reports.length === 0 && (
              <Text color={colors.muted}>Geen vermiste kinderen in {town}</Text>
            )}
            {reports.map((report) => (
              <ReportListItem
                key={report.id}
                title={formatReportTitle(report)}
                subtitle={formatReportSubtitle(report)}
                photoUrl={report.photoUrl}
                onPress={() => router.navigate({ pathname: '/melding/[id]', params: { id: report.id } })}
              />
            ))}
            <Text size="sm" color={colors.muted}>
              Je krijgt een melding zodra er in jouw gemeente een nieuwe bijkomt.
            </Text>
          </Stack>
        </Stack>

        <Stack gap="sm">
          <StyledButton
            label="Kind vermist melden"
            subtitle="Duurt minder dan een minuut"
            variant="alert"
            size="xl"
            onPress={() => router.navigate('../melden')}
            testID="report-start-button"
          />
          <Pressable
            onPress={() => void Linking.openURL('tel:112')}
            accessibilityRole="link"
            style={styles.emergency}
          >
            <Text size="sm" color={colors.muted} align="center">
              Bij direct gevaar, bv. in het water: bel eerst <Text size="sm" weight="bold">112</Text>
            </Text>
          </Pressable>
        </Stack>
      </Stack>

      <TownSheet
        visible={isTownSheetOpen}
        selected={town}
        onSelect={(newTown) => {
          setIsTownSheetOpen(false);
          void changeTown(newTown);
        }}
        onClose={() => setIsTownSheetOpen(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  emergency: { minHeight: 44, justifyContent: 'center' },
});