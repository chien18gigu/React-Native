import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import ServiceCard from '../components/ServiceCard';

export default function HomeScreen({ services, onSelectService }) {
  return (
    <FlatList
      data={services}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.content}
      ListHeaderComponent={
        <View style={styles.banner}>
          <Text style={styles.badge}>BookingApp</Text>
          <Text style={styles.bannerTitle}>Đặt lịch dịch vụ nhanh chóng</Text>
          <Text style={styles.bannerDesc}>
            Chọn dịch vụ phù hợp, chọn ngày giờ và xác nhận lịch hẹn chỉ trong vài bước.
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <ServiceCard service={item} onPress={onSelectService} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 28 },
  banner: {
    backgroundColor: '#1d4ed8',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  bannerTitle: { color: '#ffffff', fontSize: 21, fontWeight: '900' },
  bannerDesc: { color: '#dbeafe', fontSize: 13, lineHeight: 19, marginTop: 6 },
});
