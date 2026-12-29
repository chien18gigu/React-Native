import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CategorySummaryBar({ counts, selected, onSelect }) {
  const entries = [
    { key: 'Tất cả', label: 'Tất cả', count: counts.total },
    ...counts.byCategory.map((item) => ({
      key: item.category,
      label: item.category,
      count: item.count,
    })),
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {entries.map((entry) => {
        const active = selected === entry.key;
        return (
          <TouchableOpacity
            key={entry.key}
            style={[styles.card, active && styles.cardActive]}
            onPress={() => onSelect(entry.key)}
          >
            <Text style={[styles.label, active && styles.textActive]}>{entry.label}</Text>
            <View style={[styles.badge, active && styles.badgeActive]}>
              <Text style={[styles.badgeText, active && styles.badgeTextActive]}>
                {entry.count}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: 8, paddingVertical: 4 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  cardActive: {
    backgroundColor: '#0f172a',
    borderColor: '#0f172a',
  },
  label: { fontSize: 13, fontWeight: '700', color: '#334155' },
  textActive: { color: '#ffffff' },
  badge: {
    backgroundColor: '#e2e8f0',
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  badgeActive: { backgroundColor: '#2563eb' },
  badgeText: { fontSize: 12, fontWeight: '800', color: '#0f172a' },
  badgeTextActive: { color: '#ffffff' },
});
