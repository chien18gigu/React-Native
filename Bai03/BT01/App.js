import React, { useState } from 'react';
import {
  Alert,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import ActionButtons from './components/ActionButtons';
import ResultBanner from './components/ResultBanner';

export default function App() {
  const [status, setStatus] = useState('Chưa có thao tác');
  const [message, setMessage] = useState(
    'Hãy chọn một nút bên dưới để kiểm tra hộp thoại xác nhận.'
  );
  const [timestamp, setTimestamp] = useState('');

  const updateResult = (newStatus, newMessage) => {
    setStatus(newStatus);
    setMessage(newMessage);
    setTimestamp(new Date().toLocaleTimeString('vi-VN'));
  };

  const showConfirm = (title, msg, onConfirm, onCancel) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const ok = window.confirm(`${title}\n\n${msg}`);
      if (ok) onConfirm?.();
      else onCancel?.();
      return;
    }

    Alert.alert(title, msg, [
      {
        text: 'Hủy bỏ',
        style: 'cancel',
        onPress: onCancel,
      },
      {
        text: 'Đồng ý',
        style: 'destructive',
        onPress: onConfirm,
      },
    ]);
  };

  const handleSave = () => {
    const successMsg = 'Thông tin đã được lưu thành công.';
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(`Thành công\n\n${successMsg}`);
    } else {
      Alert.alert('Thành công', successMsg, [{ text: 'OK' }]);
    }
    updateResult('Lưu thành công', successMsg);
  };

  const handleDelete = () => {
    showConfirm(
      'Xác nhận xóa dữ liệu',
      'Bạn có chắc chắn muốn xóa dữ liệu này không?',
      () => updateResult('Đã xóa dữ liệu', 'Người dùng chọn: Đồng ý xóa.'),
      () => updateResult('Đã hủy xóa', 'Người dùng chọn: Hủy bỏ.')
    );
  };

  const handleExit = () => {
    showConfirm(
      'Xác nhận thoát',
      'Bạn có muốn kết thúc phiên làm việc không?',
      () =>
        updateResult(
          'Kết thúc phiên làm việc',
          'Người dùng chọn: Đồng ý thoát (ứng dụng đã ghi nhận trạng thái thoát).'
        ),
      () => updateResult('Tiếp tục làm việc', 'Người dùng chọn: Hủy bỏ thoát.')
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Ứng dụng xác nhận thao tác</Text>
        <Text style={styles.subtitle}>Bài 3 • Bài tập 1 (Alert API)</Text>

        <ActionButtons
          onSave={handleSave}
          onDelete={handleDelete}
          onExit={handleExit}
        />

        <ResultBanner
          status={status}
          message={message}
          timestamp={timestamp}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
    marginBottom: 8,
  },
});
