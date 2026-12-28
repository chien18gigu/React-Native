import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatVND } from '../data/productsData';

export default function ProductDetail({ product, quantityInCart, onAdd, onBack, onOpenCart }) {
  if (!product) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <Text style={styles.backText}>← Quay lại danh sách</Text>
      </TouchableOpacity>

      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.card}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{formatVND(product.price)}</Text>
        <Text style={styles.desc}>{product.description}</Text>

        {quantityInCart > 0 && (
          <Text style={styles.inCartNote}>
            Đang có {quantityInCart} sản phẩm này trong giỏ hàng.
          </Text>
        )}

        <TouchableOpacity style={styles.primaryBtn} onPress={() => onAdd(product)}>
          <Text style={styles.primaryText}>Thêm vào giỏ hàng</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={onOpenCart}>
          <Text style={styles.secondaryText}>Xem giỏ hàng & thanh toán</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 32 },
  backBtn: { marginBottom: 12 },
  backText: { color: '#1d4ed8', fontWeight: '700', fontSize: 14 },
  image: { width: '100%', height: 230, borderRadius: 18, marginBottom: 14 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  category: { fontSize: 12, fontWeight: '700', color: '#0f766e' },
  name: { fontSize: 22, fontWeight: '800', color: '#0f172a', marginTop: 4 },
  price: { fontSize: 20, fontWeight: '800', color: '#1d4ed8', marginTop: 8 },
  desc: { fontSize: 14, color: '#475569', lineHeight: 21, marginTop: 12 },
  inCartNote: {
    marginTop: 12,
    fontSize: 13,
    color: '#15803d',
    fontWeight: '600',
  },
  primaryBtn: {
    marginTop: 18,
    backgroundColor: '#1d4ed8',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryText: { color: '#ffffff', fontWeight: '700', fontSize: 15 },
  secondaryBtn: {
    marginTop: 10,
    backgroundColor: '#f1f5f9',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryText: { color: '#0f172a', fontWeight: '700', fontSize: 14 },
});
