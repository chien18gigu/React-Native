import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatVND } from '../data/productsData';

export default function ProductCard({ product, onSelect, onAddToCart }) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.88}
      onPress={() => onSelect(product)}
    >
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.price}>{formatVND(product.price)}</Text>
        <View style={styles.actions}>
          <Text style={styles.detailLink}>Chi tiết</Text>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={(e) => {
              e.stopPropagation?.();
              onAddToCart(product);
            }}
          >
            <Text style={styles.addText}>+ Thêm</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 12,
  },
  image: { width: 88, height: 88, borderRadius: 10, backgroundColor: '#f1f5f9' },
  body: { flex: 1, justifyContent: 'space-between' },
  category: { fontSize: 11, fontWeight: '700', color: '#0f766e' },
  name: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  price: { fontSize: 14, fontWeight: '800', color: '#1d4ed8' },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  detailLink: { fontSize: 12, color: '#64748b', fontWeight: '600' },
  addBtn: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  addText: { color: '#ffffff', fontSize: 12, fontWeight: '700' },
});
