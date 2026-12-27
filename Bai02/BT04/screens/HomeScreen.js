import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen({ onOpenList }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.heroCard}>
          <Text style={styles.badge}>MultiScreenApp</Text>
          <Text style={styles.title}>Xin chào, A Chiến!</Text>
          <Text style={styles.subtitle}>
            Ứng dụng nhiều màn hình gồm Trang chủ, Danh sách, Chi tiết và Cá nhân.
          </Text>

          <TouchableOpacity style={styles.primaryBtn} onPress={onOpenList}>
            <Text style={styles.primaryBtnText}>Mở danh sách →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Luồng thao tác</Text>
          <Text style={styles.infoText}>1. Chuyển tab: Trang chủ • Danh sách • Cá nhân</Text>
          <Text style={styles.infoText}>2. Chọn 1 mục trong Danh sách để xem Chi tiết</Text>
          <Text style={styles.infoText}>3. Nhấn nút Quay lại để về Danh sách</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f1f5f9' },
  container: { flex: 1, padding: 16, justifyContent: 'center', gap: 14 },
  heroCard: { backgroundColor: '#1d4ed8', borderRadius: 20, padding: 22 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  title: { color: '#ffffff', fontSize: 24, fontWeight: '800' },
  subtitle: { color: '#dbeafe', fontSize: 14, lineHeight: 20, marginTop: 8 },
  primaryBtn: {
    marginTop: 18,
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#1d4ed8', fontWeight: '700', fontSize: 15 },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 6,
  },
  infoTitle: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  infoText: { fontSize: 13, color: '#475569' },
});
