import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ClipboardControls({ onCopy, onPaste, onClear }) {
  return (
    <View style={styles.row}>
      <TouchableOpacity style={[styles.btn, styles.copyBtn]} onPress={onCopy}>
        <Text style={styles.btnText}>Sao chép</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.pasteBtn]} onPress={onPaste}>
        <Text style={styles.btnText}>Dán</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.clearBtn]} onPress={onClear}>
        <Text style={styles.btnText}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 14,
  },
  btn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  copyBtn: {
    backgroundColor: '#0284c7',
  },
  pasteBtn: {
    backgroundColor: '#16a34a',
  },
  clearBtn: {
    backgroundColor: '#dc2626',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
