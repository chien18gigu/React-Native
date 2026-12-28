import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatVND } from '../data/productsData';

export default function CartItem({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.unitPrice}>{formatVND(item.price)} / sp</Text>
        <Text style={styles.subtotal}>
          Thành tiền: {formatVND(item.price * item.quantity)}
        </Text>

        <View style={styles.controls}>
          <View style={styles.qtyGroup}>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => onDecrement(item.id)}>
              <Text style={styles.qtyText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{item.quantity}</Text>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => onIncrement(item.id)}>
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => onRemove(item.id)}>
            <Text style={styles.removeText}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 12,
  },
  image: { width: 74, height: 74, borderRadius: 10 },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  unitPrice: { fontSize: 12, color: '#64748b', marginTop: 2 },
  subtotal: { fontSize: 13, fontWeight: '700', color: '#1d4ed8', marginTop: 4 },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  qtyGroup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: { fontSize: 16, fontWeight: '800', color: '#0f172a' },
  qtyValue: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  removeText: { color: '#dc2626', fontWeight: '700', fontSize: 13 },
});
