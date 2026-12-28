// screens/DrawerScreens.js
import React, { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

export function AboutScreen() {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Giới thiệu TravellingApp</Text>
      <Text style={styles.text}>
        Ứng dụng khám phá địa điểm du lịch kết hợp Tab Navigation, Drawer Navigation và Stack Navigation.
      </Text>
    </View>
  );
}

export function SettingsScreen() {
  const [notif, setNotif] = useState(true);
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Cài đặt</Text>
      <View style={styles.row}>
        <Text style={styles.text}>Nhận thông báo ưu đãi</Text>
        <Switch value={notif} onValueChange={setNotif} />
      </View>
    </View>
  );
}

export function ContactScreen() {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <View style={styles.box}>
      <Text style={styles.title}>Liên hệ hỗ trợ</Text>
      <TextInput
        value={message}
        onChangeText={(t) => {
          setMessage(t);
          setSent(false);
        }}
        placeholder="Nhập lời nhắn của bạn..."
        style={styles.input}
        multiline
      />
      <Pressable style={styles.btn} onPress={() => message.trim() && setSent(true)}>
        <Text style={styles.btnText}>Gửi liên hệ</Text>
      </Pressable>
      {sent && <Text style={styles.success}>Đã gửi phản hồi thành công!</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
  title: { fontSize: 20, fontWeight: '800', color: '#0f172a', marginBottom: 12 },
  text: { fontSize: 15, color: '#334155', lineHeight: 22 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    padding: 12,
    minHeight: 110,
    textAlignVertical: 'top',
  },
  btn: {
    marginTop: 14,
    backgroundColor: '#0284c7',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700' },
  success: { marginTop: 12, color: '#15803d', fontWeight: '700' },
});
