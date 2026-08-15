import * as ImageManipulator from 'expo-image-manipulator';
import { MAX_IMAGE_SIZE } from './constants';

export const compressImage = async (uri: string, maxSize = MAX_IMAGE_SIZE): Promise<string> => {
  let compressedUri = uri;
  let quality = 0.9;
  let fileInfo = await fetch(compressedUri).then(r => r.blob()).then(b => ({ size: b.size }));

  // Try compressing by reducing quality
  while (fileInfo.size > maxSize && quality > 0.3) {
    const result = await ImageManipulator.manipulateAsync(
      compressedUri,
      [{ resize: { width: 1200 } }],
      { compress: quality, format: ImageManipulator.SaveFormat.JPEG }
    );
    compressedUri = result.uri;
    fileInfo = await fetch(compressedUri).then(r => r.blob()).then(b => ({ size: b.size }));
    quality -= 0.15;
  }

  // If still too large, reduce dimensions
  if (fileInfo.size > maxSize) {
    const result = await ImageManipulator.manipulateAsync(
      compressedUri,
      [{ resize: { width: 800 } }],
      { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
    );
    compressedUri = result.uri;
  }

  return compressedUri;
};
