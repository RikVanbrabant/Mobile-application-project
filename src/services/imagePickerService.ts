import * as ImagePicker from 'expo-image-picker';
import type { PickedPhoto } from '../types/Photo';

export type PhotoSource = 'camera' | 'library';

export type PickPhotoResult =
  | { status: 'picked'; photo: PickedPhoto }
  | { status: 'cancelled' }
  | { status: 'denied' };

const OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  // A smaller file uploads faster on a beach with a weak connection
  quality: 0.6,
  allowsEditing: false,
};

/** Asks permission, then opens the camera or the gallery. The only place that uses expo-image-picker. */
export async function pickPhoto(source: PhotoSource): Promise<PickPhotoResult> {
  const permission =
    source === 'camera'
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) return { status: 'denied' };

  const result =
    source === 'camera'
      ? await ImagePicker.launchCameraAsync(OPTIONS)
      : await ImagePicker.launchImageLibraryAsync(OPTIONS);

  const asset = result.canceled ? undefined : result.assets[0];
  if (asset === undefined) return { status: 'cancelled' };

  return { status: 'picked', photo: { uri: asset.uri, mimeType: asset.mimeType ?? 'image/jpeg' } };
}
