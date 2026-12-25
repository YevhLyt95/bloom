import * as FileSystem from 'expo-file-system/legacy';

export async function savePlantPhotoLocally(sourceUri) {
    if (!sourceUri) return null;

    const dir = `${FileSystem.documentDirectory}plants/`;
    await FileSystem.makeDirectoryAsync(dir, {intermediates: true});

    const cleanUri = sourceUri.split('?')[0];
    const extMatch = cleanUri.split('.').pop()?.toLowerCase();
    const ext = extMatch && extMatch.length <= 5 ? extMatch : 'jpg';
    const destUri = `${dir}plant_${Date.now()}.${ext}`;
    await FileSystem.copyAsync({from: sourceUri, to: destUri});
    return destUri;
}