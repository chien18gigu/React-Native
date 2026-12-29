import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AppearanceSection from './components/AppearanceSection';
import ProfileSection from './components/ProfileSection';
import {
  DEFAULT_SETTINGS,
  FONT_SCALE,
  loadSettings,
  resetSettingsStorage,
  saveSettings,
} from './storage/settingsStorage';

const COPY = {
  vi: {
    appTitle: 'Cài đặt cá nhân',
    subtitle: 'Bài 4 • Bài tập 1 — SettingsApp (AsyncStorage)',
    profileSection: 'Thông tin cá nhân',
    fullName: 'Họ và tên',
    fullNamePlaceholder: 'Nhập họ tên',
    email: 'Email',
    emailPlaceholder: 'name@example.edu.vn',
    appearanceSection: 'Giao diện & Tùy chọn',
    language: 'Ngôn ngữ',
    languageDesc: 'Chọn ngôn ngữ hiển thị',
    fontSize: 'Cỡ chữ',
    fontSizeDesc: 'Áp dụng trực tiếp cho giao diện',
    darkMode: 'Giao diện tối',
    darkModeDesc: 'Chuyển đổi giữa chế độ sáng và tối',
    notifications: 'Thông báo',
    notificationsDesc: 'Bật hoặc tắt nhắc nhở từ ứng dụng',
    saveBtn: 'Lưu cấu hình',
    resetBtn: 'Khôi phục mặc định',
    confirmTitle: 'Xác nhận đặt lại cấu hình',
    confirmMessage:
      'Bạn có chắc chắn muốn khôi phục toàn bộ cài đặt về mặc định không?',
    cancel: 'Hủy',
    confirm: 'Đặt lại',
    savedTitle: 'Đã lưu',
    savedMessage: 'Cấu hình đã được lưu vào AsyncStorage.',
    resetDoneTitle: 'Đã khôi phục',
    resetDoneMessage: 'Đã đặt lại toàn bộ cấu hình về mặc định.',
    statusLabel: 'Trạng thái lưu trữ',
    statusOn: 'Bật',
    statusOff: 'Tắt',
  },
  en: {
    appTitle: 'My Settings',
    subtitle: 'Lesson 4 • Exercise 1 — SettingsApp (AsyncStorage)',
    profileSection: 'Personal Info',
    fullName: 'Full Name',
    fullNamePlaceholder: 'Enter full name',
    email: 'Email',
    emailPlaceholder: 'name@example.edu.vn',
    appearanceSection: 'Appearance & Preferences',
    language: 'Language',
    languageDesc: 'Choose display language',
    fontSize: 'Font Size',
    fontSizeDesc: 'Applied live across the screen',
    darkMode: 'Dark Mode',
    darkModeDesc: 'Switch between light and dark theme',
    notifications: 'Notifications',
    notificationsDesc: 'Enable or disable app alerts',
    saveBtn: 'Save Settings',
    resetBtn: 'Reset to Default',
    confirmTitle: 'Confirm Reset',
    confirmMessage:
      'Are you sure you want to restore all settings to their default values?',
    cancel: 'Cancel',
    confirm: 'Reset',
    savedTitle: 'Saved',
    savedMessage: 'Preferences have been saved to AsyncStorage.',
    resetDoneTitle: 'Restored',
    resetDoneMessage: 'All settings have been reset to default.',
    statusLabel: 'Storage Status',
    statusOn: 'On',
    statusOff: 'Off',
  },
};

const LIGHT_THEME = {
  bg: '#f1f5f9',
  card: '#ffffff',
  inputBg: '#f8fafc',
  text: '#0f172a',
  subtext: '#475569',
  border: '#e2e8f0',
  accent: '#1d4ed8',
};

const DARK_THEME = {
  bg: '#0b1120',
  card: '#111827',
  inputBg: '#1e293b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#334155',
  accent: '#3b82f6',
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const restored = await loadSettings();
      setSettings(restored);
      setLoading(false);
    })();
  }, []);

  const theme = settings.darkMode ? DARK_THEME : LIGHT_THEME;
  const scale = FONT_SCALE[settings.fontSize] || 1;
  const copy = COPY[settings.language] || COPY.vi;

  const notify = (title, message) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const handleFieldChange = (key, value) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: value };
      // Lưu ngay khi đổi Switch/Ngôn ngữ/Cỡ chữ để đảm bảo giữ trạng thái ổn định
      if (key === 'darkMode' || key === 'notifications' || key === 'language' || key === 'fontSize') {
        saveSettings(next).catch(() => {});
      }
      return next;
    });
  };

  const handleSave = async () => {
    setSaving(true);
    const saved = await saveSettings({
      ...settings,
      fullName: settings.fullName.trim(),
      email: settings.email.trim(),
    });
    setSettings(saved);
    setSaving(false);
    notify(copy.savedTitle, copy.savedMessage);
  };

  const executeReset = async () => {
    const defaults = await resetSettingsStorage();
    setSettings(defaults);
    notify(copy.resetDoneTitle, copy.resetDoneMessage);
  };

  const handleResetRequest = () => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      if (window.confirm(`${copy.confirmTitle}\n\n${copy.confirmMessage}`)) {
        executeReset();
      }
      return;
    }

    Alert.alert(copy.confirmTitle, copy.confirmMessage, [
      { text: copy.cancel, style: 'cancel' },
      { text: copy.confirm, style: 'destructive', onPress: executeReset },
    ]);
  };

  const summaryText = useMemo(() => {
    const notif = settings.notifications ? copy.statusOn : copy.statusOff;
    const mode = settings.darkMode ? 'Dark' : 'Light';
    return `${mode} • ${settings.language.toUpperCase()} • ${settings.fontSize} • Notif: ${notif}`;
  }, [settings, copy]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.title, { color: theme.text, fontSize: 24 * scale }]}>
          {copy.appTitle}
        </Text>
        <Text style={[styles.subtitle, { color: theme.subtext, fontSize: 13 * scale }]}>
          {copy.subtitle}
        </Text>

        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color={theme.accent} />
            <Text style={{ color: theme.subtext, marginTop: 10 }}>
              Đang khôi phục cấu hình...
            </Text>
          </View>
        ) : (
          <>
            <ProfileSection
              settings={settings}
              onChange={handleFieldChange}
              theme={theme}
              scale={scale}
              copy={copy}
            />

            <AppearanceSection
              settings={settings}
              onChange={handleFieldChange}
              theme={theme}
              scale={scale}
              copy={copy}
            />

            <View style={[styles.summaryBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <Text style={[styles.summaryLabel, { color: theme.subtext, fontSize: 12 * scale }]}>
                {copy.statusLabel}
              </Text>
              <Text style={[styles.summaryValue, { color: theme.text, fontSize: 13 * scale }]}>
                {summaryText}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.saveBtn, { backgroundColor: theme.accent }]}
              onPress={handleSave}
              disabled={saving}
            >
              <Text style={[styles.btnText, { fontSize: 15 * scale }]}>
                {saving ? '...' : copy.saveBtn}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.resetBtn, { borderColor: '#ef4444' }]}
              onPress={handleResetRequest}
            >
              <Text style={[styles.resetText, { fontSize: 15 * scale }]}>
                {copy.resetBtn}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { padding: 16, paddingBottom: 36 },
  title: { fontWeight: '800' },
  subtitle: { marginTop: 4, marginBottom: 16 },
  loadingBox: { paddingVertical: 48, alignItems: 'center' },
  summaryBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    marginBottom: 14,
  },
  summaryLabel: { fontWeight: '600' },
  summaryValue: { fontWeight: '700', marginTop: 4 },
  saveBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnText: { color: '#ffffff', fontWeight: '800' },
  resetBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  resetText: { color: '#ef4444', fontWeight: '800' },
});
