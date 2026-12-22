import { Image, StyleSheet, View } from 'react-native';
import { useColors } from '../theme/useColors';
import type { PickedPhoto } from '../types/Photo';
import { Row } from './primitives/Row';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';
import { StyledButton } from './StyledButton';

interface PhotoPickerProps {
  photo: PickedPhoto | undefined;
  error: string | undefined;
  onPickFromLibrary: () => void;
  onTakePhoto: () => void;
  onRemove: () => void;
}

/** "Foto (niet verplicht)": two buttons to add a photo, or the preview with "Foto verwijderen". */
export function PhotoPicker({ photo, error, onPickFromLibrary, onTakePhoto, onRemove }: PhotoPickerProps) {
  const colors = useColors();

  return (
    <Stack gap="sm">
      <Text size="sm" weight="bold">Foto (niet verplicht)</Text>
      {photo === undefined ? (
        <Row gap="sm">
          <View style={styles.button}>
            <StyledButton
              label="Kies uit galerij"
              variant="soft"
              onPress={onPickFromLibrary}
              testID="report-photo-library-button"
            />
          </View>
          <View style={styles.button}>
            <StyledButton label="Neem foto" variant="soft" onPress={onTakePhoto} testID="report-photo-camera-button" />
          </View>
        </Row>
      ) : (
        <>
          <Image
            source={{ uri: photo.uri }}
            style={styles.preview}
            resizeMode="cover"
            accessibilityLabel="Gekozen foto"
            testID="report-photo-preview"
          />
          <StyledButton label="Foto verwijderen" variant="ghost" onPress={onRemove} testID="report-photo-remove-button" />
        </>
      )}
      {error !== undefined && <Text size="sm" weight="medium" color={colors.alert}>{error}</Text>}
    </Stack>
  );
}

const styles = StyleSheet.create({
  button: { flex: 1 },
  preview: { height: 200, width: '100%', borderRadius: 14 },
});
