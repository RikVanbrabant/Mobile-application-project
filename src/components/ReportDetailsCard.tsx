import { Image, StyleSheet } from 'react-native';
import type { Report } from '../types/Report';
import { useColors } from '../theme/useColors';
import { formatTime } from '../utils/format';
import { InfoTile } from './InfoTile';
import { PhotoPlaceholder } from './PhotoPlaceholder';
import { Card } from './primitives/Card';
import { Row } from './primitives/Row';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';

interface ReportDetailsCardProps {
  report: Report;
}

/** Photo, name, description, "Waar" and "Laatst gezien" of one report (screens 4 and 5). */
export function ReportDetailsCard({ report }: ReportDetailsCardProps) {
  const colors = useColors();

  return (
    <Card>
      <Stack gap="md">
        {report.photoUrl !== undefined ? (
          <Image
            source={{ uri: report.photoUrl }}
            style={styles.photo}
            resizeMode="cover"
            accessibilityLabel={`Foto van ${report.childName}`}
            testID="report-photo"
          />
        ) : (
          <PhotoPlaceholder />
        )}
        <Stack>
          <Text size="lg" weight="bold">{report.childName}, {report.age} jaar</Text>
          <Text color={colors.muted}>{report.description}</Text>
        </Stack>
        <Row gap="sm" align="stretch">
          <InfoTile label="Waar" value={report.locationHint} />
          <InfoTile label="Laatst gezien" value={formatTime(report.lastSeenAt)} />
        </Row>
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({
  photo: { height: 200, width: '100%', borderRadius: 14 },
});
