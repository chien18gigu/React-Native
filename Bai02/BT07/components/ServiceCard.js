import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function ServiceCard({ service, onPress }) {
  return (
    <Pressable
      onPress={() => onPress(service)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Image source={{ uri: service.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {service.name}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.duration}>⏱ {service.duration}</Text>
          <Text style={styles.price}>{service.price}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
  },
  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  image: {
    width: 88,
    height: 88,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
  },
  body: { flex: 1, justifyContent: 'space-between' },
  name: { fontSize: 15, fontWeight: '800', color: '#0f172a' },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  duration: { fontSize: 12, color: '#475569', fontWeight: '600' },
  price: { fontSize: 14, color: '#1d4ed8', fontWeight: '800' },
});
