import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function EventHistoryList({ events }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Lịch sử 5 sự kiện gần nhất</Text>

      {events.length === 0 ? (
        <Text style={styles.empty}>
          Chưa có sự kiện nào. Hãy chuyển tab/ứng dụng hoặc bật-tắt mạng để kiểm tra.
        </Text>
      ) : (
        events.map((ev, index) => (
          <View key={ev.id} style={styles.item}>
            <View style={styles.itemTop}>
              <Text style={styles.badge}>
                #{index + 1} • {ev.category}
              </Text>
              <Text style={styles.time}>{ev.time}</Text>
            </View>
            <Text style={styles.desc}>{ev.description}</Text>
          </View>
        ))
      )}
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
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 10,
  },
  empty: {
    fontSize: 13,
    color: '#64748b',
  },
  item: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  itemTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  badge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  time: {
    fontSize: 12,
    color: '#64748b',
  },
  desc: {
    fontSize: 13,
    color: '#0f172a',
  },
});
