import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DestinationCard({ item, isFavorite, onPress, onToggleFavorite }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Pressable onPress={onToggleFavorite} style={styles.heartBtn}>
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={20}
          color={isFavorite ? '#ef4444' : '#ffffff'}
        />
      </Pressable>
      <View style={styles.body}>
        <View style={styles.rowBetween}>
          <Text style={styles.title} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.rating}>★ {item.rating}</Text>
        </View>
        <Text style={styles.location}>{item.location} • {item.category}</Text>
        <View style={styles.rowBetween}>
          <Text style={styles.price}>{item.price}</Text>
          <Text style={styles.detailLink}>Chi tiết →</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  image: { width: '100%', height: 165 },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { padding: 14 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 17, fontWeight: '700', color: '#0f172a', flex: 1, marginRight: 8 },
  rating: { fontSize: 13, fontWeight: '700', color: '#d97706' },
  location: { fontSize: 13, color: '#64748b', marginTop: 4, marginBottom: 10 },
  price: { fontSize: 15, fontWeight: '800', color: '#0284c7' },
  detailLink: { fontSize: 13, fontWeight: '600', color: '#0f172a' },
});
