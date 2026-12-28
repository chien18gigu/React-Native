import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { selectTotalQuantity } from '../store/cartSlice';

export default function CartBadge({ onPress }) {
  const totalQuantity = useSelector(selectTotalQuantity);

  return (
    <TouchableOpacity style={styles.btn} onPress={onPress} activeOpacity={0.85}>
      <Text style={styles.icon}>🛒</Text>
      <Text style={styles.label}>Giỏ hàng</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{totalQuantity}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1d4ed8',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    gap: 6,
  },
  icon: { fontSize: 15 },
  label: { color: '#ffffff', fontWeight: '700', fontSize: 13 },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: { color: '#ffffff', fontSize: 11, fontWeight: '800' },
});
