import React from 'react';
import {
  Linking,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function PermissionBanner({ status, onRequestAgain }) {
  if (status === 'granted') return null;

  const openSettings = () => {
    if (Platform.OS === 'web') return;
    Linking.openSettings?.().catch(() => {});
  };

  return (
    <View style={styles.box}>
      <Text style={styles.title}>Chưa có quyền truy cập vị trí</Text>
      <Text style={styles.desc}>
        {status === 'denied_forever'
          ? 'Quyền vị trí đã bị từ chối vĩnh viễn. Hãy mở Cài đặt thiết bị để cấp lại quyền Vị trí cho ứng dụng.'
          : 'Ứng dụng cần quyền GPS để ghi nhận tọa độ và tính quãng đường hành trình.'}
      </Text>
      <View style={styles.row}>
        <TouchableOpacity style={styles.retryBtn} onPress={onRequestAgain}>
          <Text style={styles.retryText}>Cấp quyền lại</Text>
        </TouchableOpacity>
        {Platform.OS !== 'web' && (
          <TouchableOpacity style={styles.settingsBtn} onPress={openSettings}>
            <Text style={styles.settingsText}>Mở Cài đặt</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fca5a5',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
    color: '#991b1b',
  },
  desc: {
    fontSize: 13,
    color: '#7f1d1d',
    marginTop: 4,
    lineHeight: 19,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  retryBtn: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 13,
  },
  settingsBtn: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#fca5a5',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  settingsText: {
    color: '#991b1b',
    fontWeight: '700',
    fontSize: 13,
  },
});
