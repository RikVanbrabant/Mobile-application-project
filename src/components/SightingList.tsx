import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';
import type { Sighting } from '../types/Sighting';
import { formatTime } from '../utils/format';
import { Card } from './primitives/Card';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';

interface SightingListProps {
  childName: string;
  sightings: Sighting[];
  /** "Reacties" on screen 5, "Reacties van anderen" on screen 4. */
  title?: string;
}

/** "Reacties": green cards for "veilig bij de post" first, then the "gezien" reactions (screens 4 and 5). */
export function SightingList({ childName, sightings, title = 'Reacties' }: SightingListProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  // The service sorts newest first, so filtering keeps that order within each group
  const atPost = sightings.filter((sighting) => sighting.kind === 'at_post');
  const seen = sightings.filter((sighting) => sighting.kind === 'seen');

  return (
    <Stack gap="sm">
      <Text size="lg" weight="bold">{title}</Text>
      {sightings.length === 0 && <Text color={colors.muted}>Nog geen reacties.</Text>}

      {atPost.map((sighting) => (
        <View key={sighting.id} style={styles.safeCard} testID="sighting-at-post">
          <Text weight="bold" color={colors.safe}>
            {`${childName} is veilig bij ${sighting.postName ?? ''}`}
          </Text>
          <Text size="sm" color={colors.safe}>
            {`${formatTime(sighting.createdAt)} · ${sighting.authorName}`}
          </Text>
        </View>
      ))}

      {seen.map((sighting) => (
        // Card has no testID prop, so a plain View carries it for the tests
        <View key={sighting.id} testID="sighting-seen">
          <Card>
            <Text size="sm" color={colors.muted}>
              {`${formatTime(sighting.createdAt)} · ${sighting.authorName}`}
            </Text>
            <Text>{sighting.message}</Text>
          </Card>
        </View>
      ))}
    </Stack>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    safeCard: { backgroundColor: colors.safeSoft, borderRadius: 20, padding: 14, gap: 2 },
  });
}
