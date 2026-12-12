### Thực hành: Xin chào React Native!

Báo cáo quy trình thực hiện và kết quả bài thực hành xây dựng ứng dụng di động đầu tiên với React Native trên nền tảng Expo Snack.

### 1. Quy trình thực hiện

Tạo tài khoản Expo:

Truy cập https://expo.dev/, đăng ký và đăng nhập vào tài khoản cá nhân để quản lý và lưu trữ các dự án Snack trực tuyến.

Khởi tạo dự án Snack mới:

Mở trình soạn thảo trực tuyến Expo Snack, tạo một dự án mới và đặt tên là Xin chào React Native!.

Cập nhật mã nguồn giới thiệu cá nhân & Lưu dự án:

Thay thế mã nguồn mặc định trong tệp App.js bằng giao diện thẻ giới thiệu cá nhân của A Chiến (sử dụng các thành phần cơ bản của React Native như View, Text, StyleSheet và Platform).

Nhấn Save để lưu lại toàn bộ thay đổi trên tài khoản Expo.

Lấy liên kết nộp bài:

Sao chép đường dẫn chia sẻ (Share link) của Snack vừa lưu để chuẩn bị nộp bài theo yêu cầu.

Kiểm tra thực tế trên thiết bị di động:

Cài đặt ứng dụng Expo Go trên điện thoại cá nhân.

Quét mã QR hiển thị trên giao diện Expo Snack để tải và chạy thử nghiệm trực tiếp ứng dụng trên thiết bị thật.

### 2. Mã nguồn ứng dụng (App.js)

import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.badge}>REACT NATIVE</Text>
        <Text style={styles.greeting}>
          Xin chào! Tôi là <Text style={styles.name}>A Chiến</Text>
        </Text>
        <Text style={styles.subtitle}>
          Đang học xây dựng ứng dụng di động với React Native.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e7ff',
    ...Platform.select({
      ios: {
        shadowColor: '#1e3a8a',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  badge: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#4f46e5',
    backgroundColor: '#eef2ff',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 14,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 8,
  },
  name: {
    color: '#2563eb',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
    textAlign: 'center',
  },
});


### 3. Kết quả thực hiện

Trạng thái lưu trữ & chia sẻ: Dự án Xin chào React Native! đã được lưu thành công trên tài khoản Expo (expo.dev) không phát sinh lỗi biên dịch, sẵn sàng chia sẻ qua đường dẫn Snack.

Hiển thị giao diện trên thiết bị thật (Expo Go):

Ứng dụng khởi chạy mượt mà trên điện thoại thông qua Expo Go sau khi quét mã QR.

Màn hình hiển thị nền xanh nhạt (#eef2ff) với thẻ thông tin màu trắng bo góc (borderRadius: 20), đổ bóng tương thích đa nền tảng (shadow trên iOS / elevation trên Android) nằm chính giữa màn hình.

Nội dung hiển thị rõ ràng gồm nhãn REACT NATIVE, dòng chào Xin chào! Tôi là A Chiến (tên A Chiến được tô nổi bật màu xanh dương #2563eb) và dòng mô tả Đang học xây dựng ứng dụng di động với React Native. bên dưới.

- Link Snack : https://snack.expo.dev/@a-chien/xinchaoreactnative
