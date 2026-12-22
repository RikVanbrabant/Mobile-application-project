import { View } from 'react-native';
import type { Role } from '../types/User';
import { Badge } from './primitives/Badge';

interface RoleBadgeProps {
  role: Role;
}

const BADGES: Record<Role, { label: string; variant: 'default' | 'success' | 'warning' }> = {
  bezoeker: { label: 'Bezoeker', variant: 'default' },
  redder: { label: 'Redder', variant: 'success' },
  admin: { label: 'Admin', variant: 'warning' },
};

/** The user's role as a badge: "Bezoeker", "Redder" or "Admin" (settings screen). */
export function RoleBadge({ role }: RoleBadgeProps) {
  const badge = BADGES[role];
  // Badge has no testID prop, so a plain View carries it for the tests
  return (
    <View testID="settings-role-badge">
      <Badge label={badge.label} variant={badge.variant} />
    </View>
  );
}
