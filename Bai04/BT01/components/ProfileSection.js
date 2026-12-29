import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function ProfileSection({ settings, onChange, theme, scale, copy }) {
  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.sectionTitle, { color: theme.accent, fontSize: 13 * scale }]}>
        {copy.profileSection}
      </Text>

      <Text style={[styles.fieldLabel, { color: theme.text, fontSize: 14 * scale }]}>
        {copy.fullName}
      </Text>
      <TextInput
        value={settings.fullName}
        onChangeText={(text) => onChange('fullName', text)}
        placeholder={copy.fullNamePlaceholder}
        placeholderTextColor={theme.subtext}
        style={[
          styles.input,
          {
            color: theme.text,
            backgroundColor: theme.inputBg,
            borderColor: theme.border,
            fontSize: 15 * scale,
          },
        ]}
      />

      <Text style={[styles.fieldLabel, { color: theme.text, fontSize: 14 * scale }]}>
        {copy.email}
      </Text>
      <TextInput
        value={settings.email}
        onChangeText={(text) => onChange('email', text)}
        placeholder={copy.emailPlaceholder}
        placeholderTextColor={theme.subtext}
        keyboardType="email-address"
        autoCapitalize="none"
        style={[
          styles.input,
          {
            color: theme.text,
            backgroundColor: theme.inputBg,
            borderColor: theme.border,
            fontSize: 15 * scale,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 10,
  },
  fieldLabel: {
    fontWeight: '600',
    marginTop: 6,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
