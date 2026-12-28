import React, { useEffect, useRef } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Flashcard({ card, isFlipped, onFlip, status }) {
  const flipAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 180 : 0,
      friction: 8,
      tension: 65,
      useNativeDriver: true,
    }).start();
  }, [isFlipped, flipAnim]);

  const frontRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [1, 1, 0, 0],
  });

  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [0, 0, 1, 1],
  });

  return (
    <TouchableOpacity activeOpacity={0.92} onPress={onFlip} style={styles.container}>
      {/* Mặt trước: Tiếng Anh */}
      <Animated.View
        style={[
          styles.face,
          styles.front,
          {
            opacity: frontOpacity,
            transform: [{ perspective: 1000 }, { rotateY: frontRotateY }],
          },
        ]}
      >
        <View style={styles.topMeta}>
          <Text style={styles.tag}>TIẾNG ANH</Text>
          {status && (
            <Text
              style={[
                styles.statusBadge,
                status === 'known' ? styles.knownBadge : styles.reviewBadge,
              ]}
            >
              {status === 'known' ? 'Đã nhớ' : 'Cần ôn tập'}
            </Text>
          )}
        </View>
        <Text style={styles.word}>{card.en}</Text>
        <Text style={styles.ipa}>{card.ipa}</Text>
        <Text style={styles.hint}>Nhấn vào thẻ để lật xem nghĩa</Text>
      </Animated.View>

      {/* Mặt sau: Nghĩa tiếng Việt */}
      <Animated.View
        style={[
          styles.face,
          styles.back,
          {
            opacity: backOpacity,
            transform: [{ perspective: 1000 }, { rotateY: backRotateY }],
          },
        ]}
      >
        <Text style={[styles.tag, styles.backTag]}>NGHĨA TIẾNG VIỆT</Text>
        <Text style={styles.meaning}>{card.vi}</Text>
        <Text style={styles.example}>“{card.example}”</Text>
        <Text style={styles.hint}>Nhấn để quay lại mặt tiếng Anh</Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { height: 260, marginBottom: 18 },
  face: {
    position: 'absolute',
    inset: 0,
    backfaceVisibility: 'hidden',
    borderRadius: 22,
    padding: 22,
    justifyContent: 'space-between',
    borderWidth: 1,
  },
  front: { backgroundColor: '#ffffff', borderColor: '#cbd5e1' },
  back: { backgroundColor: '#eff6ff', borderColor: '#93c5fd' },
  topMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tag: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563eb',
    letterSpacing: 0.6,
  },
  backTag: { color: '#1d4ed8' },
  statusBadge: {
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  knownBadge: { backgroundColor: '#dcfce7', color: '#15803d' },
  reviewBadge: { backgroundColor: '#fef3c7', color: '#b45309' },
  word: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0f172a',
    textAlign: 'center',
  },
  ipa: {
    fontSize: 15,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 4,
  },
  meaning: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1e3a8a',
    textAlign: 'center',
  },
  example: {
    fontSize: 14,
    color: '#334155',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  hint: { fontSize: 12, color: '#64748b', textAlign: 'center' },
});
