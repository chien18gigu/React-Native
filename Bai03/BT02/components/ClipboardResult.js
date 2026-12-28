import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ClipboardResult({ pastedText, statusText }) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Nội dung dán từ Clipboard</Text>
      <Text style={styles.content}>
        {pastedText ? pastedText : 'Chưa có nội dung được dán.'}
      </Text>
      <Text style={styles.status}>Trạng thái: {statusText}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#64748b',
  },
  content: {
    fontSize: 16,
    color: '#0f172a',
    minHeight: 40,
  },
  status: {
    fontSize: 13,
    color: '#475569',
  },
});
