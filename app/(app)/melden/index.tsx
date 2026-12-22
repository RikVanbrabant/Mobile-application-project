import { useState } from 'react';
import { router } from 'expo-router';
import { ChoiceChips, type ChoiceOption } from '../../../src/components/ChoiceChips';
import { Card } from '../../../src/components/primitives/Card';
import { PhotoPicker } from '../../../src/components/PhotoPicker';
import { InputField } from '../../../src/components/primitives/InputField';
import { Screen } from '../../../src/components/primitives/Screen';
import { Stack } from '../../../src/components/primitives/Stack';
import { Text } from '../../../src/components/primitives/Text';
import { StyledButton } from '../../../src/components/StyledButton';
import { useReportDraftStore } from '../../../src/state/useReportDraftStore';
import { useColors } from '../../../src/theme/useColors';
import { GENDERS, type Gender } from '../../../src/types/Report';
import { formatGenderLabel } from '../../../src/utils/format';
import { hasErrors, validateWho, type WhoErrors } from '../../../src/utils/reportValidation';

const GENDER_OPTIONS: ChoiceOption<Gender>[] = GENDERS.map((gender) => ({
  value: gender,
  label: formatGenderLabel(gender),
}));

export default function ReportWhoScreen() {
  const colors = useColors();

  const childName = useReportDraftStore((state) => state.childName);
  const age = useReportDraftStore((state) => state.age);
  const gender = useReportDraftStore((state) => state.gender);
  const description = useReportDraftStore((state) => state.description);
  const setChildName = useReportDraftStore((state) => state.setChildName);
  const setAge = useReportDraftStore((state) => state.setAge);
  const setGender = useReportDraftStore((state) => state.setGender);
  const setDescription = useReportDraftStore((state) => state.setDescription);
  const photo = useReportDraftStore((state) => state.photo);
  const photoError = useReportDraftStore((state) => state.photoError);
  const choosePhoto = useReportDraftStore((state) => state.choosePhoto);
  const removePhoto = useReportDraftStore((state) => state.removePhoto);
  const reset = useReportDraftStore((state) => state.reset);
  const [errors, setErrors] = useState<WhoErrors>({});

  const handleNext = () => {
    const newErrors = validateWho({ childName, age, description });
    setErrors(newErrors);
    if (!hasErrors(newErrors)) router.navigate('/melden/waar');
  };

  const handleCancel = () => {
    reset();
    setErrors({});
    router.navigate('/');
  };

  return (
    <Screen padding="lg">
      <Stack flex={1} justify="space-between" gap="lg">
        <Stack gap="lg">
          <Stack>
            <Text size="sm" weight="bold" color={colors.alertDark}>Stap 1 van 2</Text>
            <Text size="xl" heading>Wie?</Text>
          </Stack>

          <Card>
            <Stack gap="md">
              <InputField
                label="Voornaam"
                value={childName}
                onChangeText={setChildName}
                placeholder="bv. Lotte"
                autoCapitalize="words"
                error={errors.childName}
                testID="report-name-input"
              />
              <InputField
                label="Leeftijd"
                value={age}
                onChangeText={setAge}
                placeholder="bv. 6"
                keyboardType="number-pad"
                error={errors.age}
                testID="report-age-input"
              />
              <Stack gap="sm">
                <Text size="sm" weight="bold">Geslacht</Text>
                <ChoiceChips
                  options={GENDER_OPTIONS}
                  selected={gender}
                  onSelect={setGender}
                  onClear={() => setGender(undefined)}
                  testIDPrefix="report-gender"
                />
              </Stack>
              <InputField
                label="Kleding en uiterlijk"
                value={description}
                onChangeText={setDescription}
                placeholder="bv. Geel badpak, blauwe pet, blond haar"
                autoCapitalize="sentences"
                multiline
                error={errors.description}
                testID="report-description-input"
              />
              <PhotoPicker
                photo={photo}
                error={photoError}
                onPickFromLibrary={() => void choosePhoto('library')}
                onTakePhoto={() => void choosePhoto('camera')}
                onRemove={removePhoto}
              />
            </Stack>
          </Card>
        </Stack>

        <Stack gap="sm">
          <StyledButton label="Volgende" size="lg" onPress={handleNext} testID="report-next-button" />
          <StyledButton label="Annuleren" variant="ghost" onPress={handleCancel} testID="report-cancel-button" />
        </Stack>
      </Stack>
    </Screen>
  );
}