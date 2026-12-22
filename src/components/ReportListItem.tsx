import { useMemo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';
import { Badge } from './primitives/Badge';
import { Card } from './primitives/Card';
import { Row } from './primitives/Row';
import { Text } from './primitives/Text';

interface ReportListItemProps {
  title: string;
  subtitle: string;
  onPress: () => void;
  /** Signed URL of the child's photo; without it the placeholder is shown. */
  photoUrl?: string;
}

export function ReportListItem({ title, subtitle, onPress, photoUrl }: ReportListItemProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Card onPress={onPress}>
      <Row gap="sm">
        {photoUrl !== undefined ? (
          <Image
            source={{ uri: photoUrl }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel="Foto van het kind"
          />
        ) : (
          <View style={styles.photo}>
            <Text size="sm" color={colors.muted}>[Foto]</Text>
          </View>
        )}
        <View style={styles.text}>
          <Text weight="bold">{title}</Text>
          <Text size="sm" color={colors.muted}>{subtitle}</Text>
        </View>
        <View>
          <Badge label="Vermist" variant="error" />
        </View>
      </Row>
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    photo: {
      width: 56,
      height: 56,
      borderRadius: 12,
      backgroundColor: colors.photo,
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: { width: 56, height: 56, borderRadius: 12 },
    text: { flex: 1, gap: 2 },
  });
}
