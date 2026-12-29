import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function StatusSummary({ appState, network }) {
  const isOnline = network.isConnected;
  const statusColor = isOnline ? '#16a34a' : '#dc2626';
  const statusBg = isOnline ? '#f0fdf4' : '#fef2f2';
  const statusBorder = isOnline ? '#86efac' : '#fca5a5';

  return (
    <View style={styles.grid}>
      <View style={styles.card}>
        <Text style={styles.label}>Trạng thái ứng dụng</Text>
        <Text style={styles.appStateText}>{appState}</Text>
        <Text style={styles.hint}>Theo dõi qua AppState API</Text>
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: statusBg, borderColor: statusBorder },
        ]}
      >
        <Text style={styles.label}>Kết nối mạng</Text>
        <View style={styles.badgeRow}>
          <View style={[styles.dot, { backgroundColor: statusColor }]} />
          <Text style={[styles.netStatus, { color: statusColor }]}>
            {isOnline ? 'Có kết nối' : 'Mất kết nối'}
          </Text>
        </View>
        <Text style={styles.typeText}>Loại: {network.connectionType}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: 12,
    marginBottom: 14,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  appStateText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 6,
  },
  hint: {
    fontSize: 12,
    color: '#475569',
    marginTop: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  netStatus: {
    fontSize: 20,
    fontWeight: '800',
  },
  typeText: {
    fontSize: 14,
    color: '#1e293b',
    fontWeight: '600',
    marginTop: 6,
  },
});
