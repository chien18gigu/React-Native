import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ResultSummary({
  deckTitle,
  total,
  knownCount,
  reviewCount,
  onRestart,
  onReviewOnly,
  onBackToDecks,
}) {
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 70,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  return (
    <Animated.View
      style={[
        styles.card,
        { opacity: opacityAnim, transform: [{ scale: scaleAnim }] },
      ]}
    >
      <Text style={styles.emoji}>🎉</Text>
      <Text style={styles.title}>Hoàn thành bộ từ!</Text>
      <Text style={styles.subtitle}>{deckTitle}</Text>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{total}</Text>
          <Text style={styles.statLabel}>Tổng thẻ</Text>
        </View>
        <View style={[styles.statBox, styles.knownBox]}>
          <Text style={[styles.statNum, { color: '#15803d' }]}>{knownCount}</Text>
          <Text style={styles.statLabel}>Đã nhớ</Text>
        </View>
        <View style={[styles.statBox, styles.reviewBox]}>
          <Text style={[styles.statNum, { color: '#b45309' }]}>{reviewCount}</Text>
          <Text style={styles.statLabel}>Cần ôn tập</Text>
        </View>
      </View>

      {reviewCount > 0 && (
        <TouchableOpacity style={styles.reviewBtn} onPress={onReviewOnly}>
          <Text style={styles.reviewBtnText}>Ôn lại thẻ cần ôn tập ({reviewCount})</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.primaryBtn} onPress={onRestart}>
        <Text style={styles.primaryBtnText}>Học lại từ đầu</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryBtn} onPress={onBackToDecks}>
        <Text style={styles.secondaryBtnText}>Chọn bộ từ khác</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  emoji: { fontSize: 48, marginBottom: 8 },
  title: { fontSize: 22, fontWeight: '800', color: '#0f172a' },
  subtitle: { fontSize: 14, color: '#64748b', marginTop: 4, marginBottom: 20 },
  statsRow: { flexDirection: 'row', gap: 10, width: '100%', marginBottom: 20 },
  statBox: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
  },
  knownBox: { backgroundColor: '#f0fdf4' },
  reviewBox: { backgroundColor: '#fffbeb' },
  statNum: { fontSize: 22, fontWeight: '800', color: '#0f172a' },
  statLabel: { fontSize: 12, color: '#475569', marginTop: 2 },
  reviewBtn: {
    width: '100%',
    backgroundColor: '#fef3c7',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  reviewBtnText: { color: '#92400e', fontWeight: '700' },
  primaryBtn: {
    width: '100%',
    backgroundColor: '#2563eb',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryBtnText: { color: '#ffffff', fontWeight: '700' },
  secondaryBtn: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  secondaryBtnText: { color: '#334155', fontWeight: '600' },
});
