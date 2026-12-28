import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ActionButtons({ onSave, onDelete, onExit }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={[styles.btn, styles.saveBtn]} onPress={onSave}>
        <Text style={styles.btnText}>Lưu thông tin</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.deleteBtn]} onPress={onDelete}>
        <Text style={styles.btnText}>Xóa dữ liệu</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.exitBtn]} onPress={onExit}>
        <Text style={styles.btnText}>Thoát</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    marginVertical: 16,
  },
  btn: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveBtn: {
    backgroundColor: '#16a34a',
  },
  deleteBtn: {
    backgroundColor: '#dc2626',
  },
  exitBtn: {
    backgroundColor: '#334155',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
