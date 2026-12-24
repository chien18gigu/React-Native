import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DetailScreen({ item, onBack }) {
  if (!item) return null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.headerBack}>← Quay lại</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Chi tiết mục</Text>
          <View style={{ width: 64 }} />
        </View>

        <View style={styles.content}>
          <View style={styles.card}>
            <Text style={styles.badge}>
              {item.category} • {item.duration} • {item.rating}
            </Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>

          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backBtnText}>← Quay lại danh sách</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f1f5f9' },
  container: { flex: 1 },
  topBar: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBack: { color: '#93c5fd', fontSize: 14, fontWeight: '700' },
  headerTitle: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  content: { flex: 1, padding: 16, justifyContent: 'space-between' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  badge: { fontSize: 12, fontWeight: '700', color: '#0f766e', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: '800', color: '#0f172a' },
  subtitle: { fontSize: 14, color: '#475569', marginTop: 6 },
  description: { fontSize: 15, color: '#1e293b', lineHeight: 23, marginTop: 16 },
  backBtn: {
    backgroundColor: '#0f172a',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  backBtnText: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
});
