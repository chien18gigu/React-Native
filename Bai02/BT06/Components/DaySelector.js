import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DaySelector({ days, selectedDay, onSelectDay, schedules }) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {days.map((day) => {
          const active = day.key === selectedDay;
          const count = schedules.filter((item) => item.day === day.key).length;

          return (
            <TouchableOpacity
              key={day.key}
              style={[styles.dayBtn, active && styles.dayBtnActive]}
              onPress={() => onSelectDay(day.key)}
              activeOpacity={0.85}
            >
              <Text style={[styles.dayLabel, active && styles.dayLabelActive]}>
                {day.label}
              </Text>
              <View style={[styles.dot, count === 0 && styles.dotEmpty, active && styles.dotActive]} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingVertical: 12,
  },
  row: { paddingHorizontal: 14, gap: 8, flexDirection: 'row' },
  dayBtn: {
    width: 48,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dayBtnActive: { backgroundColor: '#1d4ed8' },
  dayLabel: { fontSize: 14, fontWeight: '800', color: '#334155' },
  dayLabelActive: { color: '#ffffff' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#16a34a' },
  dotEmpty: { backgroundColor: '#cbd5e1' },
  dotActive: { backgroundColor: '#bfdbfe' },
});
