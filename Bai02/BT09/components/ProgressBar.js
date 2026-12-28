import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

export default function ProgressBar({ current, total, color = '#2563eb' }) {
  const animWidth = useRef(new Animated.Value(0)).current;
  const ratio = total > 0 ? Math.min(current / total, 1) : 0;

  useEffect(() => {
    Animated.timing(animWidth, {
      toValue: ratio,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [ratio, animWidth]);

  const widthPercent = animWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.wrapper}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>Tiến độ học</Text>
        <Text style={styles.counter}>
          {current}/{total} thẻ
        </Text>
      </View>
      <View style={styles.track}>
        <Animated.View
          style={[styles.fill, { width: widthPercent, backgroundColor: color }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: { fontSize: 13, color: '#475569', fontWeight: '600' },
  counter: { fontSize: 13, color: '#0f172a', fontWeight: '700' },
  track: {
    height: 10,
    backgroundColor: '#e2e8f0',
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 999 },
});
