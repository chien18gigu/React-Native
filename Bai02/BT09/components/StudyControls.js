import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function StudyControls({
  onPrev,
  onNext,
  onMarkKnown,
  onMarkReview,
  canPrev,
  canNext,
}) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.reviewBtn, styles.statusBtn]}
          onPress={onMarkReview}
        >
          <Text style={styles.reviewText}>Cần ôn tập</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.knownBtn, styles.statusBtn]}
          onPress={onMarkKnown}
        >
          <Text style={styles.knownText}>Đã nhớ</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.navBtn, !canPrev && styles.disabled]}
          disabled={!canPrev}
          onPress={onPrev}
        >
          <Text style={styles.navText}>← Quay lại</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navBtn, styles.primaryNav, !canNext && styles.disabled]}
          disabled={!canNext}
          onPress={onNext}
        >
          <Text style={[styles.navText, styles.primaryText]}>Tiếp theo →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 10 },
  row: { flexDirection: 'row', gap: 10 },
  statusBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  reviewBtn: { backgroundColor: '#fef3c7', borderWidth: 1, borderColor: '#f59e0b' },
  knownBtn: { backgroundColor: '#dcfce7', borderWidth: 1, borderColor: '#16a34a' },
  reviewText: { color: '#92400e', fontWeight: '700', fontSize: 14 },
  knownText: { color: '#166534', fontWeight: '700', fontSize: 14 },
  navBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  primaryNav: { backgroundColor: '#0f172a', borderColor: '#0f172a' },
  navText: { fontWeight: '700', color: '#0f172a', fontSize: 14 },
  primaryText: { color: '#ffffff' },
  disabled: { opacity: 0.4 },
});
