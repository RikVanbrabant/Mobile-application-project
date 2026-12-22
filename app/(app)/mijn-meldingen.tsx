import { useCallback } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { ReportListItem } from '../../src/components/ReportListItem';
import { useAuthStore } from '../../src/state/useAuthStore';
import { useReportStore } from '../../src/state/useReportStore';
import { useColors } from '../../src/theme/useColors';
import { formatReportSubtitle, formatReportTitle } from '../../src/utils/format';

export default function MyReportsScreen() {
  const colors = useColors();

  const userId = useAuthStore((state) => state.user?.id);
  const myReports = useReportStore((state) => state.myReports);
  const error = useReportStore((state) => state.myReportsError);
  const myReportsUserId = useReportStore((state) => state.myReportsUserId);
  const loadMyReports = useReportStore((state) => state.loadMyReports);

  // Reload every time the tab comes into view (e.g. after closing a report)
  useFocusEffect(
    useCallback(() => {
      if (userId !== undefined) void loadMyReports(userId);
    }, [loadMyReports, userId]),
  );

  return (
    <Screen padding="lg">
      <Stack gap="lg">
        <Text size="xl" heading>Mijn meldingen</Text>
        {/* Until this user's reports are loaded the list stays empty for a moment (no spinner, on purpose) */}
        {myReportsUserId === userId && (
          <Stack gap="sm">
            {error !== undefined && <Text color={colors.alert}>{error}</Text>}
            {error === undefined && myReports.length === 0 && (
              <Text color={colors.muted}>Je hebt geen actieve meldingen.</Text>
            )}
            {myReports.map((report) => (
              <ReportListItem
                key={report.id}
                title={formatReportTitle(report)}
                subtitle={formatReportSubtitle(report)}
                photoUrl={report.photoUrl}
                onPress={() => router.navigate({ pathname: '/melding/[id]', params: { id: report.id } })}
              />
            ))}
          </Stack>
        )}
      </Stack>
    </Screen>
  );
}
