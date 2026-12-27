import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function EmptySchedule({ dayName }) {
  return (
    <View style={styles.box}>
      <Text style={styles.icon}>📅</Text>
      <Text style={styles.title}>Không có lịch học</Text>
      <Text style={styles.desc}>
        {dayName} hiện chưa có môn học nào. Bạn có thể nghỉ ngơi hoặc tự ôn tập.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#cbd5e1',
    marginTop: 12,
  },
  icon: { fontSize: 32, marginBottom: 8 },
  title: { fontSize: 17, fontWeight: '800', color: '#0f172a' },
  desc: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
});
