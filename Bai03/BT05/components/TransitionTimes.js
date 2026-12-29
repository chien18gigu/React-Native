import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function TransitionTimes({ lastBackgroundAt, lastForegroundAt }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Mốc chuyển đổi vòng đời</Text>
      <View style={styles.row}>
        <Text style={styles.key}>Sang background:</Text>
        <Text style={styles.val}>{lastBackgroundAt || 'Chưa ghi nhận'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.key}>Quay lại foreground:</Text>
        <Text style={styles.val}>{lastForegroundAt || 'Chưa ghi nhận'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    marginBottom: 14,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 6,
  },
  key: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '600',
  },
  val: {
    fontSize: 13,
    color: '#0f172a',
    fontWeight: '700',
  },
});
