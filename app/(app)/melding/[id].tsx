import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Row } from '../../../src/components/primitives/Row';
import { Screen } from '../../../src/components/primitives/Screen';
import { Stack } from '../../../src/components/primitives/Stack';
import { Text } from '../../../src/components/primitives/Text';
import { ReportDetailsCard } from '../../../src/components/ReportDetailsCard';
import { SightingActions } from '../../../src/components/SightingActions';
import { SightingList } from '../../../src/components/SightingList';
import { StyledButton } from '../../../src/components/StyledButton';
import { useAuthStore } from '../../../src/state/useAuthStore';
import { useReportStore } from '../../../src/state/useReportStore';
import { useSightingStore } from '../../../src/state/useSightingStore';
import { colors } from '../../../src/theme';
import type { SightingKind } from '../../../src/types/Sighting';
import { formatSeenQuestion } from '../../../src/utils/format';

export default function ReportScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const user = useAuthStore((state) => state.user);
  const report = useReportStore((state) => state.selectedReport);
  const loadedReportId = useReportStore((state) => state.loadedReportId);
  const error = useReportStore((state) => state.reportError);
  const loadReport = useReportStore((state) => state.loadReport);
  const sightings = useSightingStore((state) => state.sightings);
  const loadError = useSightingStore((state) => state.loadError);
  const isSending = useSightingStore((state) => state.isSending);
  const sendError = useSightingStore((state) => state.sendError);
  const loadSightings = useSightingStore((state) => state.loadSightings);
  const sendSighting = useSightingStore((state) => state.sendSighting);
  const clearSendError = useSightingStore((state) => state.clearSendError);

  const [openForm, setOpenForm] = useState<SightingKind | undefined>(undefined);
  const [thanks, setThanks] = useState<string | undefined>(undefined);

  // Who you are for this report decides what you see (the database enforces the same rules)
  const isReporter = report?.reporterId !== undefined && report.reporterId === user?.id;
  const isRescuer = user?.role === 'redder' || user?.role === 'admin';
  const canSeeReactions =
    report !== undefined &&
    (isReporter || user?.role === 'admin' || (user?.role === 'redder' && user.town === report.town));
  const reportId = report?.id === id ? report.id : undefined;

  useEffect(() => {
    if (typeof id === 'string') void loadReport(id);
  }, [id, loadReport]);

  useEffect(() => {
    if (reportId !== undefined && canSeeReactions) void loadSightings(reportId);
  }, [reportId, canSeeReactions, loadSightings]);

  const openSightingForm = (kind: SightingKind) => {
    clearSendError();
    setThanks(undefined);
    setOpenForm(kind);
  };

  const closeSightingForm = () => {
    clearSendError();
    setOpenForm(undefined);
  };

  const submitSighting = async (kind: SightingKind, text: string) => {
    if (reportId === undefined) return;
    const isSent = await sendSighting({
      reportId,
      kind,
      message: kind === 'seen' ? text : '',
      postName: kind === 'at_post' ? text : undefined,
    });
    if (!isSent) return;

    setOpenForm(undefined);
    setThanks(
      kind === 'seen' ? 'Bedankt! De ouder ziet je reactie.' : 'Bedankt! De ouder ziet dat het kind bij jullie is.',
    );
    if (canSeeReactions) void loadSightings(reportId);
  };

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

          {canSeeReactions &&
            (loadError !== undefined ? (
              <Text color={colors.alert}>{loadError}</Text>
            ) : (
              // Filter on the report, so reactions of a report opened before never show here
              <SightingList
                childName={report.childName}
                sightings={sightings.filter((sighting) => sighting.reportId === report.id)}
              />
            ))}
        </Stack>

        <Stack gap="sm">
          {/* The reporter does not react on their own report (F05 gives them screen 4) */}
          {!isReporter && (
            <SightingActions
              isRescuer={isRescuer}
              openForm={openForm}
              thanks={thanks}
              isSending={isSending}
              sendError={sendError}
              onOpenForm={openSightingForm}
              onSubmit={(kind, text) => void submitSighting(kind, text)}
              onCancel={closeSightingForm}
            />
          )}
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
