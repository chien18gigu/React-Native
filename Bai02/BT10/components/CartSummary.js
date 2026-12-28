import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatVND } from '../data/productsData';

export default function CartSummary({ totalQuantity, totalPrice, onCheckout }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>Tổng số lượng</Text>
        <Text style={styles.value}>{totalQuantity} sản phẩm</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Tổng thanh toán</Text>
        <Text style={styles.totalPrice}>{formatVND(totalPrice)}</Text>
      </View>
      <TouchableOpacity
        style={[styles.btn, totalQuantity === 0 && styles.disabled]}
        disabled={totalQuantity === 0}
        onPress={onCheckout}
      >
        <Text style={styles.btnText}>Thanh toán giả lập</Text>
      </TouchableOpacity>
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
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: { fontSize: 14, color: '#475569', fontWeight: '600' },
  value: { fontSize: 15, color: '#0f172a', fontWeight: '700' },
  totalPrice: { fontSize: 19, color: '#1d4ed8', fontWeight: '800' },
  btn: {
    marginTop: 4,
    backgroundColor: '#15803d',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabled: { backgroundColor: '#94a3b8' },
  btnText: { color: '#ffffff', fontWeight: '800', fontSize: 15 },
});
