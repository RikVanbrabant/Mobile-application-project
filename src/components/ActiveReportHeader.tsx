import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';
import type { Town } from '../types/Town';
import { formatElapsed } from '../utils/format';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';

interface ActiveReportHeaderProps {
  childName: string;
  town: Town;
  createdAt: Date;
}

/** Seconds between the given time and now. */
function secondsSince(date: Date): number {
  return Math.floor((Date.now() - date.getTime()) / 1000);
}

/** Orange-red header of screen 4 with the time since the report was made, counting up every second. */
export function ActiveReportHeader({ childName, town, createdAt }: ActiveReportHeaderProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [seconds, setSeconds] = useState(() => secondsSince(createdAt));

  useEffect(() => {
    setSeconds(secondsSince(createdAt));
    const timer = setInterval(() => setSeconds(secondsSince(createdAt)), 1000);
    return () => clearInterval(timer);
  }, [createdAt]);

  return (
    <View style={styles.header}>
      <Stack gap="sm">
        <Text size="sm" weight="bold" color={colors.onAccent}>
          {`MELDING ACTIEF · ${formatElapsed(seconds)}`}
        </Text>
        <Text size="xl" heading color={colors.onAccent}>{`We zoeken ${childName}`}</Text>
        <Text color={colors.onAccent}>{`Iedereen met de app in ${town} ziet je melding`}</Text>
      </Stack>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    header: { backgroundColor: colors.alert, borderRadius: 20, padding: 20 },
  });
}
