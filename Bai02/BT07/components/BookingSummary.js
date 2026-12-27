import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function BookingSummary({ service, date, time, customerName }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Thông tin đặt lịch</Text>

      <View style={styles.row}>
        <Text style={styles.key}>Dịch vụ:</Text>
        <Text style={styles.val}>{service?.name}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.key}>Thời lượng:</Text>
        <Text style={styles.val}>{service?.duration}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.key}>Chi phí:</Text>
        <Text style={styles.price}>{service?.price}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.key}>Ngày hẹn:</Text>
        <Text style={styles.val}>{date}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.key}>Giờ hẹn:</Text>
        <Text style={styles.val}>{time}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.key}>Khách hàng:</Text>
        <Text style={styles.val}>{customerName || 'Chưa nhập'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  title: { fontSize: 16, fontWeight: '800', color: '#0f172a', marginBottom: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  key: { fontSize: 13, color: '#64748b', fontWeight: '600' },
  val: { flex: 1, fontSize: 13, color: '#0f172a', fontWeight: '700', textAlign: 'right' },
  price: { fontSize: 14, color: '#1d4ed8', fontWeight: '800' },
});
