import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DeckCard({ deck, onSelect }) {
  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: deck.color, borderLeftWidth: 6 }]}
      activeOpacity={0.85}
      onPress={() => onSelect(deck)}
    >
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.title}>{deck.title}</Text>
          <Text style={styles.subtitle}>{deck.subtitle}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: `${deck.color}18` }]}>
          <Text style={[styles.badgeText, { color: deck.color }]}>
            {deck.cards.length} thẻ
          </Text>
        </View>
      </View>
      <Text style={styles.cta}>Bắt đầu học →</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  info: { flex: 1 },
  title: { fontSize: 17, fontWeight: '700', color: '#0f172a' },
  subtitle: { fontSize: 13, color: '#64748b', marginTop: 4 },
  badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  cta: { marginTop: 12, fontSize: 13, fontWeight: '600', color: '#1d4ed8' },
});
