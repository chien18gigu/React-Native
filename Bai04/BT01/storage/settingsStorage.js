import AsyncStorage from '@react-native-async-storage/async-storage';

export const SETTINGS_KEY = '@settings_app_config_v1';

export const DEFAULT_SETTINGS = {
  fullName: 'A Chiến',
  email: 'achien.student@example.edu.vn',
  language: 'vi',        // 'vi' | 'en'
  fontSize: 'medium',      // 'small' | 'medium' | 'large'
  darkMode: false,         // false (Sáng) | true (Tối)
  notifications: true,     // Bật/tắt thông báo
};

export const FONT_SCALE = {
  small: 0.9,
  medium: 1,
  large: 1.18,
};

let memoryFallback = null;

export async function loadSettings() {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch (error) {
    console.warn('AsyncStorage load fallback:', error);
    return memoryFallback ? { ...DEFAULT_SETTINGS, ...memoryFallback } : { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings) {
  const payload = {
    ...DEFAULT_SETTINGS,
    ...settings,
    updatedAt: new Date().toISOString(),
  };
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn('AsyncStorage save fallback:', error);
    memoryFallback = payload;
  }
  return payload;
}

export async function resetSettingsStorage() {
  try {
    await AsyncStorage.removeItem(SETTINGS_KEY);
  } catch (error) {
    console.warn('AsyncStorage reset fallback:', error);
  }
  memoryFallback = null;
  return { ...DEFAULT_SETTINGS };
}
