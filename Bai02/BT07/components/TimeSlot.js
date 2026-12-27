import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function TimeSlot({ slots, selectedSlot, onSelectSlot }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Chọn khung giờ</Text>
      <View style={styles.grid}>
        {slots.map((slot) => {
          const active = slot === selectedSlot;
          return (
            <Pressable
              key={slot}
              onPress={() => onSelectSlot(slot)}
              style={[styles.slot, active && styles.slotActive]}
            >
              <Text style={[styles.slotText, active && styles.slotTextActive]}>{slot}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '700', color: '#0f172a', marginBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slot: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  slotActive: { backgroundColor: '#0f766e', borderColor: '#0f766e' },
  slotText: { fontSize: 13, fontWeight: '700', color: '#334155' },
  slotTextActive: { color: '#ffffff' },
});
