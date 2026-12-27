import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ScheduleCard({ item }) {
  return (
    <View style={[styles.card, { borderLeftColor: item.color }]}>
      <View style={styles.topRow}>
        <Text style={styles.subject}>{item.subject}</Text>
        <View style={[styles.timeBadge, { backgroundColor: item.bgSoft }]}>
          <Text style={[styles.timeText, { color: item.color }]}>{item.time}</Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.meta}>🏫 Phòng: {item.room}</Text>
        <Text style={styles.meta}>👨‍🏫 GV: {item.lecturer}</Text>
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
    borderColor: '#e2e8f0',
    borderLeftWidth: 6,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  subject: { flex: 1, fontSize: 16, fontWeight: '800', color: '#0f172a' },
  timeBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  timeText: { fontSize: 12, fontWeight: '700' },
  metaRow: { marginTop: 10, gap: 4 },
  meta: { fontSize: 13, color: '#475569' },
});
