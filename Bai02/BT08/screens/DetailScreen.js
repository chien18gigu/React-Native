// screens/DetailScreen.js
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function DetailScreen({ route, favorites, onToggleFavorite }) {
  const { destination } = route.params;
  const isFav = favorites.includes(destination.id);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: destination.image }} style={styles.hero} />
      <View style={styles.content}>
        <Text style={styles.category}>{destination.category} • ★ {destination.rating}</Text>
        <Text style={styles.title}>{destination.name}</Text>
        <Text style={styles.location}>{destination.location}</Text>
        <Text style={styles.price}>Chi phí tham khảo: {destination.price}</Text>
        <Text style={styles.desc}>{destination.description}</Text>

        <Pressable
          style={[styles.btn, isFav && styles.btnActive]}
          onPress={() => onToggleFavorite(destination.id)}
        >
          <Text style={styles.btnText}>
            {isFav ? 'Đã lưu vào Yêu thích' : 'Thêm vào Yêu thích'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  hero: { width: '100%', height: 260 },
  content: { padding: 18 },
  category: { fontSize: 13, fontWeight: '700', color: '#0284c7' },
  title: { fontSize: 24, fontWeight: '800', color: '#0f172a', marginTop: 4 },
  location: { fontSize: 14, color: '#64748b', marginTop: 4 },
  price: { fontSize: 16, fontWeight: '700', color: '#0f172a', marginTop: 12 },
  desc: { fontSize: 15, lineHeight: 22, color: '#334155', marginTop: 12 },
  btn: {
    marginTop: 22,
    backgroundColor: '#0284c7',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnActive: { backgroundColor: '#ef4444' },
  btnText: { color: '#ffffff', fontWeight: '700', fontSize: 15 },
});
