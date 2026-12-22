import { useState } from 'react';
import { ChoiceChips, type ChoiceOption } from '../../src/components/ChoiceChips';
import { Card } from '../../src/components/primitives/Card';
import { InputField } from '../../src/components/primitives/InputField';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { RoleBadge } from '../../src/components/RoleBadge';
import { SelectField } from '../../src/components/SelectField';
import { StyledButton } from '../../src/components/StyledButton';
import { TownSheet } from '../../src/components/TownSheet';
import { useAuthStore } from '../../src/state/useAuthStore';
import { useThemeStore } from '../../src/state/useThemeStore';
import type { ThemePreference } from '../../src/theme';
import { useColors } from '../../src/theme/useColors';

const THEME_OPTIONS: ChoiceOption<ThemePreference>[] = [
  { value: 'system', label: 'Systeem' },
  { value: 'light', label: 'Licht' },
  { value: 'dark', label: 'Donker' },
];

export default function SettingsScreen() {
  const colors = useColors();

  const user = useAuthStore((state) => state.user);
  const nameError = useAuthStore((state) => state.nameError);
  const townError = useAuthStore((state) => state.townError);
  const changeName = useAuthStore((state) => state.changeName);
  const changeTown = useAuthStore((state) => state.changeTown);
  const logout = useAuthStore((state) => state.logout);
  const themePreference = useThemeStore((state) => state.preference);
  const setThemePreference = useThemeStore((state) => state.setPreference);

  const [name, setName] = useState(user?.name ?? '');
  const [saved, setSaved] = useState(false);
  const [isTownSheetOpen, setIsTownSheetOpen] = useState(false);

  // The layout sends a logged-out user to /login
  if (user === undefined) return <Screen padding="lg">{null}</Screen>;

  const handleNameChange = (text: string) => {
    setName(text);
    setSaved(false);
  };

  const handleSave = async () => {
    setSaved(await changeName(name));
  };

  return (
    <Screen padding="lg">
      <Stack gap="lg">
        <Text size="xl" heading>Instellingen</Text>

        <Card>
          <Stack gap="sm">
            <Text size="sm" weight="bold">Account</Text>
            <Text color={colors.muted}>{user.email}</Text>
            <RoleBadge role={user.role} />
          </Stack>
        </Card>

        <Card>
          <Stack gap="md">
            <InputField
              label="Naam"
              value={name}
              onChangeText={handleNameChange}
              autoCapitalize="words"
              error={nameError}
              testID="settings-name-input"
            />
            {saved && <Text weight="medium" color={colors.sea}>Naam opgeslagen.</Text>}
            <StyledButton
              label="Opslaan"
              variant="primary"
              onPress={() => void handleSave()}
              testID="settings-name-save-button"
            />
          </Stack>
        </Card>

        <Card>
          <Stack gap="sm">
            <SelectField
              label="Kustgemeente"
              value={user.town}
              onPress={() => setIsTownSheetOpen(true)}
              testID="settings-town-field"
            />
            {townError !== undefined && <Text size="sm" color={colors.alert}>{townError}</Text>}
          </Stack>
        </Card>

        <Card>
          <Stack gap="sm">
            <Text size="sm" weight="bold">Thema</Text>
            <ChoiceChips
              options={THEME_OPTIONS}
              selected={themePreference}
              onSelect={(preference) => void setThemePreference(preference)}
              testIDPrefix="settings-theme"
            />
            <Text size="sm" color={colors.muted}>Systeem volgt de instelling van je toestel.</Text>
          </Stack>
        </Card>

        <StyledButton
          label="Afmelden"
          variant="secondary"
          size="lg"
          onPress={() => void logout()}
          testID="settings-logout-button"
        />
      </Stack>

      <TownSheet
        visible={isTownSheetOpen}
        selected={user.town}
        onSelect={(town) => {
          setIsTownSheetOpen(false);
          void changeTown(town);
        }}
        onClose={() => setIsTownSheetOpen(false)}
      />
    </Screen>
  );
}
