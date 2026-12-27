import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import BookingSummary from '../components/BookingSummary';

export default function ConfirmationScreen({
  service,
  date,
  time,
  customerName,
  onChangeBooking,
  onGoHome,
}) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.successBox}>
        <Text style={styles.icon}>✅</Text>
        <Text style={styles.title}>Đặt lịch thành công!</Text>
        <Text style={styles.desc}>
          Yêu cầu đặt lịch giả lập của bạn đã được ghi nhận.
        </Text>
      </View>

      <BookingSummary
        service={service}
        date={date}
        time={time}
        customerName={customerName}
      />

      <Pressable style={styles.changeBtn} onPress={onChangeBooking}>
        <Text style={styles.changeText}>Thay đổi lịch hẹn</Text>
      </Pressable>

      <Pressable style={styles.homeBtn} onPress={onGoHome}>
        <Text style={styles.homeText}>Về trang chủ</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 14, paddingBottom: 28 },
  successBox: {
    backgroundColor: '#dcfce7',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#86efac',
  },
  icon: { fontSize: 32, marginBottom: 6 },
  title: { fontSize: 20, fontWeight: '900', color: '#14532d' },
  desc: { fontSize: 13, color: '#166534', textAlign: 'center', marginTop: 4 },
  changeBtn: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  changeText: { color: '#ffffff', fontSize: 15, fontWeight: '800' },
  homeBtn: {
    backgroundColor: '#0f172a',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  homeText: { color: '#ffffff', fontSize: 15, fontWeight: '800' },
});
