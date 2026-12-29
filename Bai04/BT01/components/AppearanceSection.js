import React from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import SettingRow from './SettingRow';

const LANGUAGES = [
  { key: 'vi', label: 'Tiếng Việt' },
  { key: 'en', label: 'English' },
];

const FONT_SIZES = [
  { key: 'small', label: 'Nhỏ' },
  { key: 'medium', label: 'Vừa' },
  { key: 'large', label: 'Lớn' },
];

export default function AppearanceSection({ settings, onChange, theme, scale, copy }) {
  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.sectionTitle, { color: theme.accent, fontSize: 13 * scale }]}>
        {copy.appearanceSection}
      </Text>

      <SettingRow label={copy.language} description={copy.languageDesc} theme={theme} scale={scale}>
        <View style={styles.chipGroup}>
          {LANGUAGES.map((item) => {
            const active = settings.language === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                onPress={() => onChange('language', item.key)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? theme.accent : theme.inputBg,
                    borderColor: active ? theme.accent : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? '#ffffff' : theme.text, fontSize: 12 * scale },
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </SettingRow>

      <SettingRow label={copy.fontSize} description={copy.fontSizeDesc} theme={theme} scale={scale}>
        <View style={styles.chipGroup}>
          {FONT_SIZES.map((item) => {
            const active = settings.fontSize === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                onPress={() => onChange('fontSize', item.key)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? theme.accent : theme.inputBg,
                    borderColor: active ? theme.accent : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? '#ffffff' : theme.text, fontSize: 12 * scale },
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </SettingRow>

      <SettingRow label={copy.darkMode} description={copy.darkModeDesc} theme={theme} scale={scale}>
        <Switch
          value={settings.darkMode}
          onValueChange={(val) => onChange('darkMode', val)}
          trackColor={{ false: '#cbd5e1', true: '#3b82f6' }}
          thumbColor="#ffffff"
        />
      </SettingRow>

      <SettingRow
        label={copy.notifications}
        description={copy.notificationsDesc}
        theme={theme}
        scale={scale}
      >
        <Switch
          value={settings.notifications}
          onValueChange={(val) => onChange('notifications', val)}
          trackColor={{ false: '#cbd5e1', true: '#10b981' }}
          thumbColor="#ffffff"
        />
      </SettingRow>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
    marginBottom: 14,
  },
  sectionTitle: {
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  chipGroup: {
    flexDirection: 'row',
    gap: 6,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  chipText: {
    fontWeight: '700',
  },
});
