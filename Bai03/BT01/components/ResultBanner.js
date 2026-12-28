import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ResultBanner({ status, message, timestamp }) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Kết quả lựa chọn</Text>
      <Text style={styles.status}>{status}</Text>
      <Text style={styles.message}>{message}</Text>
      {timestamp ? <Text style={styles.time}>Cập nhật: {timestamp}</Text> : null}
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
    gap: 6,
  },
  label: {
    fontSize: 12,
    textTransform: 'uppercase',
    color: '#64748b',
    fontWeight: '700',
  },
  status: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  message: {
    fontSize: 15,
    color: '#334155',
  },
  time: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
  },
});
