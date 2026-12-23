import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { ActiveReportView } from '../../../src/components/ActiveReportView';
import { ConfirmCard } from '../../../src/components/ConfirmCard';
import { Row } from '../../../src/components/primitives/Row';
import { Screen } from '../../../src/components/primitives/Screen';
import { Stack } from '../../../src/components/primitives/Stack';
import { Text } from '../../../src/components/primitives/Text';
import { ReportActions } from '../../../src/components/ReportActions';
import { ReportDetailsCard } from '../../../src/components/ReportDetailsCard';
import { SightingActions } from '../../../src/components/SightingActions';
import { SightingList } from '../../../src/components/SightingList';
import { StyledButton } from '../../../src/components/StyledButton';
import { useAuthStore } from '../../../src/state/useAuthStore';
import { useReportStore } from '../../../src/state/useReportStore';
import { useSightingStore } from '../../../src/state/useSightingStore';
import type { ThemeColors } from '../../../src/theme';
import { useColors } from '../../../src/theme/useColors';
import type { SightingKind } from '../../../src/types/Sighting';
import { formatSeenQuestion } from '../../../src/utils/format';

type Confirm = 'found' | 'delete';

export default function ReportScreen() {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const { id } = useLocalSearchParams<{ id: string }>();
  const user = useAuthStore((state) => state.user);
  const report = useReportStore((state) => state.selectedReport);
  const loadedReportId = useReportStore((state) => state.loadedReportId);
  const error = useReportStore((state) => state.reportError);
  const loadReport = useReportStore((state) => state.loadReport);
  const isClosing = useReportStore((state) => state.isClosing);
  const actionError = useReportStore((state) => state.actionError);
  const clearActionError = useReportStore((state) => state.clearActionError);
  const closeReport = useReportStore((state) => state.closeReport);
  const deleteReport = useReportStore((state) => state.deleteReport);
  const sightings = useSightingStore((state) => state.sightings);
  const loadError = useSightingStore((state) => state.loadError);
  const isSending = useSightingStore((state) => state.isSending);
  const sendError = useSightingStore((state) => state.sendError);
  const loadSightings = useSightingStore((state) => state.loadSightings);
  const sendSighting = useSightingStore((state) => state.sendSighting);
  const clearSendError = useSightingStore((state) => state.clearSendError);
  const subscribe = useSightingStore((state) => state.subscribe);

  const [openForm, setOpenForm] = useState<SightingKind | undefined>(undefined);
  const [thanks, setThanks] = useState<string | undefined>(undefined);
  const [confirm, setConfirm] = useState<Confirm | undefined>(undefined);

  // Who you are for this report decides what you see (the database enforces the same rules)
  const isReporter = report?.reporterId !== undefined && report.reporterId === user?.id;
  const isRescuer = user?.role === 'redder' || user?.role === 'admin';
  const isRescuerOfTown =
    user?.role === 'admin' || (user?.role === 'redder' && report !== undefined && user.town === report.town);
  const canSeeReactions = report !== undefined && (isReporter || isRescuerOfTown);
  const reportId = report?.id === id ? report.id : undefined;

  // The tab navigator keeps this screen alive and reuses it for every report: start clean for a new one
  useEffect(() => {
    setOpenForm(undefined);
    setThanks(undefined);
    setConfirm(undefined);
  }, [id]);

  // Load the report every time this screen comes into view, not only the first time: the screen stays alive
  // in the background while the store may hold another report; without reloading it would stay empty.
  useFocusEffect(
    useCallback(() => {
      if (typeof id === 'string') void loadReport(id);
    }, [id, loadReport]),
  );

  useEffect(() => {
    if (reportId !== undefined && canSeeReactions) void loadSightings(reportId);
  }, [reportId, canSeeReactions, loadSightings]);

  // New reactions appear live; the returned function stops listening when the screen closes
  useEffect(() => {
    if (reportId === undefined || !canSeeReactions) return undefined;
    return subscribe(reportId);
  }, [reportId, canSeeReactions, subscribe]);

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

  const askConfirm = (kind: Confirm) => {
    clearActionError();
    setConfirm(kind);
  };

  const cancelConfirm = () => {
    clearActionError();
    setConfirm(undefined);
  };

  const confirmAction = async () => {
    if (report === undefined || confirm === undefined) return;
    const isDone = confirm === 'found' ? await closeReport(report) : await deleteReport(report);
    if (isDone) router.replace('/');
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

  // Filter on the report, so reactions of a report opened before never show here
  const reportSightings = sightings.filter((sighting) => sighting.reportId === report.id);

  const confirmation =
    confirm === undefined ? undefined : (
      <ConfirmCard
        message={
          confirm === 'found'
            ? `Is ${report.childName} gevonden? De melding en de foto worden verwijderd.`
            : 'Melding verwijderen? Dit kan niet ongedaan gemaakt worden.'
        }
        confirmLabel={confirm === 'found' ? 'Ja, gevonden' : 'Ja, verwijderen'}
        onConfirm={() => void confirmAction()}
        onCancel={cancelConfirm}
        isLoading={isClosing}
        error={actionError}
      />
    );

  // Screen 4: the reporter follows their own report
  if (isReporter) {
    return (
      <ActiveReportView
        report={report}
        sightings={reportSightings}
        sightingsError={loadError}
        confirmation={confirmation}
        onFound={() => askConfirm('found')}
        onClose={() => router.navigate('/')}
      />
    );
  }

  // Screen 5: everyone else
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
              <SightingList childName={report.childName} sightings={reportSightings} />
            ))}
        </Stack>

        <Stack gap="sm">
          {confirmation ?? (
            <>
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
              <ReportActions
                canClose={isRescuerOfTown}
                canDelete={user?.role === 'admin'}
                onFound={() => askConfirm('found')}
                onDelete={() => askConfirm('delete')}
              />
            </>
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

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.alert },
  });
}