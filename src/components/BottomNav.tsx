import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { router, usePathname, type Href } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Nav } from './primitives/Nav';
import { NavItem } from './primitives/NavItem';
import type { IoniconsName } from './primitives/Icon';
import type { ThemeColors } from '../theme';
import { useColors } from '../theme/useColors';

interface Tab {
  label: string;
  icon: IoniconsName;
  href: Href;
}

const TABS: Tab[] = [
  { label: 'Start', icon: 'home-outline', href: '/' },
  { label: 'Meldingen', icon: 'notifications-outline', href: '/mijn-meldingen' },
  { label: 'Instellingen', icon: 'settings-outline', href: '/instellingen' },
];

export function BottomNav() {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom }]}>
      <Nav>
        {TABS.map((tab) => (
          <NavItem
            key={tab.label}
            label={tab.label}
            icon={tab.icon}
            active={pathname === tab.href}
            onPress={() => router.navigate(tab.href)}
          />
        ))}
      </Nav>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrapper: { backgroundColor: colors.surface },
  });
}
