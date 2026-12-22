import { useState } from 'react';
import { router } from 'expo-router';
import { ChoiceChips, type ChoiceOption } from '../../../src/components/ChoiceChips';
import { Card } from '../../../src/components/primitives/Card';
import { InputField } from '../../../src/components/primitives/InputField';
import { Screen } from '../../../src/components/primitives/Screen';
import { Stack } from '../../../src/components/primitives/Stack';
import { Text } from '../../../src/components/primitives/Text';
import { SelectField } from '../../../src/components/SelectField';
import { StyledButton } from '../../../src/components/StyledButton';
import { TownSheet } from '../../../src/components/TownSheet';
import { useAuthStore } from '../../../src/state/useAuthStore';
import { useReportDraftStore } from '../../../src/state/useReportDraftStore';
import { useColors } from '../../../src/theme/useColors';
import { LAST_SEEN_MINUTES, type LastSeenMinutes } from '../../../src/types/Report';
import { DEFAULT_TOWN } from '../../../src/types/Town';
import { formatLastSeenOption } from '../../../src/utils/format';
import { hasErrors, validateWhere, type WhereErrors } from '../../../src/utils/reportValidation';

const LAST_SEEN_OPTIONS: ChoiceOption<LastSeenMinutes>[] = LAST_SEEN_MINUTES.map((minutes) => ({
  value: minutes,
  label: formatLastSeenOption(minutes),
}));

export default function ReportWhereScreen() {
  const colors = useColors();

  const userTown = useAuthStore((state) => state.user?.town ?? DEFAULT_TOWN);
  const draftTown = useReportDraftStore((state) => state.town);
  const locationHint = useReportDraftStore((state) => state.locationHint);
  const minutesAgo = useReportDraftStore((state) => state.minutesAgo);
  const isSending = useReportDraftStore((state) => state.isSending);
  const sendError = useReportDraftStore((state) => state.sendError);
  const setTown = useReportDraftStore((state) => state.setTown);
  const setLocationHint = useReportDraftStore((state) => state.setLocationHint);
  const setMinutesAgo = useReportDraftStore((state) => state.setMinutesAgo);
  const send = useReportDraftStore((state) => state.send);
  const [isTownSheetOpen, setIsTownSheetOpen] = useState(false);
  const [errors, setErrors] = useState<WhereErrors>({});

  // The user's own town until the parent picks another one for this report
  const town = draftTown ?? userTown;

  const handleSend = async () => {
    const newErrors = validateWhere({ locationHint });
    setErrors(newErrors);
    if (hasErrors(newErrors)) return;

    const id = await send(town);
    if (id !== undefined) router.replace({ pathname: '/melding/[id]', params: { id } });
  };

  return (
    <Screen padding="lg">
      <Stack flex={1} justify="space-between" gap="lg">
        <Stack gap="lg">
          <Stack>
            <Text size="sm" weight="bold" color={colors.alertDark}>Stap 2 van 2</Text>
            <Text size="xl" heading>Waar?</Text>
          </Stack>

          <Card>
            <Stack gap="md">
              <SelectField
                label="Kustgemeente"
                value={town}
                onPress={() => setIsTownSheetOpen(true)}
                testID="report-town-field"
              />
              <InputField
                label="Ter hoogte van"
                value={locationHint}
                onChangeText={setLocationHint}
                placeholder="bv. Redderspost 4, strandbar Zeezicht"
                autoCapitalize="sentences"
                error={errors.locationHint}
                testID="report-location-input"
              />
              <Stack gap="sm">
                <Text size="sm" weight="bold">Laatst gezien</Text>
                <ChoiceChips
                  options={LAST_SEEN_OPTIONS}
                  selected={minutesAgo}
                  onSelect={setMinutesAgo}
                  testIDPrefix="report-last-seen"
                />
              </Stack>
            </Stack>
          </Card>
        </Stack>

        <Stack gap="sm">
          {sendError !== undefined && <Text color={colors.alert}>{sendError}</Text>}
          <StyledButton
            label="Melding versturen"
            variant="alert"
            size="lg"
            isLoading={isSending}
            onPress={() => void handleSend()}
            testID="report-send-button"
          />
          <StyledButton label="Terug" variant="ghost" onPress={() => router.back()} testID="report-back-button" />
        </Stack>
      </Stack>

      {/* Only changes the town of this report, not the user's own town */}
      <TownSheet
        visible={isTownSheetOpen}
        selected={town}
        onSelect={(newTown) => {
          setTown(newTown);
          setIsTownSheetOpen(false);
        }}
        onClose={() => setIsTownSheetOpen(false)}
      />
    </Screen>
  );
}
