import type { Report } from '../types/Report';
import { colors } from '../theme';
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
  return (
    <Card>
      <Stack gap="md">
        <PhotoPlaceholder />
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