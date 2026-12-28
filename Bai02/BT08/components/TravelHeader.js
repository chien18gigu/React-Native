import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TravelHeader({ onOpenDrawer, onExploreFeatured }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.topBar}>
        <Pressable onPress={onOpenDrawer} style={styles.menuBtn}>
          <Ionicons name="menu" size={24} color="#0f172a" />
        </Pressable>
        <View>
          <Text style={styles.brand}>TravellingApp</Text>
          <Text style={styles.subBrand}>Khám phá điểm đến nổi bật</Text>
        </View>
        <Ionicons name="compass" size={26} color="#0284c7" />
      </View>

      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000',
        }}
        style={styles.banner}
        imageStyle={styles.bannerImg}
      >
        <View style={styles.overlay}>
          <Text style={styles.tag}>ƯU ĐÃI MÙA DU LỊCH</Text>
          <Text style={styles.bannerTitle}>Hành trình chạm mọi miền</Text>
          <Text style={styles.bannerDesc}>
            Gợi ý lịch trình, điểm check-in và lưu nhanh địa điểm yêu thích.
          </Text>
          <Pressable style={styles.ctaBtn} onPress={onExploreFeatured}>
            <Text style={styles.ctaText}>Xem gợi ý ngay</Text>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { padding: 16, paddingBottom: 8 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  menuBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: { fontSize: 18, fontWeight: '800', color: '#0f172a', textAlign: 'center' },
  subBrand: { fontSize: 12, color: '#64748b', textAlign: 'center' },
  banner: { height: 190, justifyContent: 'flex-end', overflow: 'hidden', borderRadius: 20 },
  bannerImg: { borderRadius: 20 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.48)',
    padding: 16,
    justifyContent: 'flex-end',
  },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: '#0284c7',
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 6,
  },
  bannerTitle: { color: '#fff', fontSize: 21, fontWeight: '800' },
  bannerDesc: { color: '#e2e8f0', fontSize: 13, marginTop: 4, marginBottom: 10 },
  ctaBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  ctaText: { color: '#0f172a', fontWeight: '700', fontSize: 13 },
});
