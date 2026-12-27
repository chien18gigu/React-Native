import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AC</Text>
          </View>
          <Text style={styles.name}>A Chiến</Text>
          <Text style={styles.role}>Sinh viên • React Native</Text>
          <Text style={styles.meta}>Bài nộp: MultiScreenApp (BT04)</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f1f5f9' },
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1d4ed8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: { color: '#ffffff', fontSize: 24, fontWeight: '800' },
  name: { fontSize: 20, fontWeight: '800', color: '#0f172a' },
  role: { fontSize: 14, color: '#475569', marginTop: 4 },
  meta: { fontSize: 13, color: '#1d4ed8', fontWeight: '600', marginTop: 12 },
});
