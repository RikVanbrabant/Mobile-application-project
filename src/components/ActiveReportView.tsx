import { useColors } from '../theme/useColors';
import type { Report } from '../types/Report';
import type { Sighting } from '../types/Sighting';
import { ActiveReportHeader } from './ActiveReportHeader';
import { Screen } from './primitives/Screen';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';
import { ReportDetailsCard } from './ReportDetailsCard';
import { SightingList } from './SightingList';
import { StyledButton } from './StyledButton';
import { TipBlock } from './TipBlock';

interface ActiveReportViewProps {
  report: Report;
  sightings: Sighting[];
  sightingsError: string | undefined;
  /** The "Gevonden" confirmation; when given it replaces the "{naam} is gevonden" button. */
  confirmation: React.ReactNode;
  onFound: () => void;
  onCall: () => void;
  onClose: () => void;
}

/** Screen 4 "Melding actief": what the reporter sees of their own report. */
export function ActiveReportView({
  report,
  sightings,
  sightingsError,
  confirmation,
  onFound,
  onCall,
  onClose,
}: ActiveReportViewProps) {
  const colors = useColors();

  return (
    <Screen padding="lg">
      <Stack flex={1} justify="space-between" gap="lg">
        <Stack gap="lg">
          <ActiveReportHeader childName={report.childName} town={report.town} createdAt={report.createdAt} />
          <ReportDetailsCard report={report} />
          {sightingsError !== undefined ? (
            <Text color={colors.alert}>{sightingsError}</Text>
          ) : (
            <SightingList childName={report.childName} sightings={sightings} title="Reacties van anderen" />
          )}
          <TipBlock text="Blijf als het kan op de plek waar je kind vertrok, en verwittig ook de redders." />
        </Stack>

        <Stack gap="sm">
          {confirmation ?? (
            <StyledButton
              label={`${report.childName} is gevonden`}
              variant="primary"
              size="lg"
              onPress={onFound}
              testID="report-found-button"
            />
          )}
          {/* "Bel 112" always stays reachable, also while confirming */}
          <StyledButton label="Bel 112" variant="secondary" size="lg" onPress={onCall} testID="report-call-button" />
          <StyledButton label="Sluiten" variant="ghost" onPress={onClose} testID="report-close-button" />
        </Stack>
      </Stack>
    </Screen>
  );
}
