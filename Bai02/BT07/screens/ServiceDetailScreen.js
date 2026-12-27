import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ServiceDetailScreen({ service, onBack, onBookNow }) {
  if (!service) return null;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Image source={{ uri: service.image }} style={styles.image} resizeMode="cover" />

      <View style={styles.card}>
        <Text style={styles.name}>{service.name}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.duration}>⏱ {service.duration}</Text>
          <Text style={styles.price}>{service.price}</Text>
        </View>
        <Text style={styles.description}>{service.description}</Text>
      </View>

      <Pressable style={styles.primaryBtn} onPress={() => onBookNow(service)}>
        <Text style={styles.primaryText}>Đặt lịch dịch vụ này →</Text>
      </Pressable>

      <Pressable style={styles.secondaryBtn} onPress={onBack}>
        <Text style={styles.secondaryText}>← Quay lại danh sách</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  image: { width: '100%', height: 200, borderRadius: 18, backgroundColor: '#e2e8f0' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  name: { fontSize: 20, fontWeight: '900', color: '#0f172a' },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  duration: { fontSize: 13, fontWeight: '700', color: '#475569' },
  price: { fontSize: 16, fontWeight: '900', color: '#1d4ed8' },
  description: { fontSize: 14, color: '#334155', lineHeight: 22, marginTop: 12 },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryText: { color: '#ffffff', fontSize: 15, fontWeight: '800' },
  secondaryBtn: {
    backgroundColor: '#ffffff',
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  secondaryText: { color: '#334155', fontSize: 14, fontWeight: '700' },
});
