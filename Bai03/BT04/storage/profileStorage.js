import AsyncStorage from '@react-native-async-storage/async-storage';

const PROFILE_KEY = '@profile_app_student_v1';
let memoryFallback = null;

export async function loadProfile() {
  try {
    const raw = await AsyncStorage.getItem(PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('AsyncStorage load fallback:', error);
    return memoryFallback;
  }
}

export async function saveProfile(profile) {
  const payload = {
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  try {
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn('AsyncStorage save fallback:', error);
    memoryFallback = payload;
  }
  return payload;
}

export async function removeProfile() {
  try {
    await AsyncStorage.removeItem(PROFILE_KEY);
  } catch (error) {
    console.warn('AsyncStorage remove fallback:', error);
  }
  memoryFallback = null;
}
