import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CourseCard({ title, instructor, progress, tag, onPress }) {
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={onPress}>
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{tag}</Text>
        </View>
      </View>

      <Text style={styles.instructor}>Giảng viên: {instructor}</Text>

      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${clampedProgress}%` }]} />
      </View>

      <Text style={styles.progressLabel}>Tiến độ: {clampedProgress}%</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  tag: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  tagText: {
    color: '#1d4ed8',
    fontSize: 11,
    fontWeight: '600',
  },
  instructor: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 6,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 999,
    overflow: 'hidden',
    marginTop: 12,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#16a34a',
    borderRadius: 999,
  },
  progressLabel: {
    fontSize: 12,
    color: '#334155',
    marginTop: 6,
    fontWeight: '500',
  },
});
