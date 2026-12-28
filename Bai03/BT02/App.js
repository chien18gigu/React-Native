import React, { useState } from 'react';
import {
  Keyboard,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import ClipboardControls from './components/ClipboardControls';
import ClipboardResult from './components/ClipboardResult';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [statusText, setStatusText] = useState('Sẵn sàng');
  const [errorText, setErrorText] = useState('');

  const handleCopy = async () => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      setErrorText('Vui lòng nhập nội dung trước khi sao chép.');
      setStatusText('Chưa có nội dung để sao chép');
      return;
    }

    try {
      await Clipboard.setStringAsync(inputText);
      Keyboard.dismiss();
      setErrorText('');
      setStatusText('Đã sao chép vào Clipboard và ẩn bàn phím');
    } catch (err) {
      if (Platform.OS === 'web' && navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(inputText);
        Keyboard.dismiss();
        setErrorText('');
        setStatusText('Đã sao chép vào Clipboard (Web)');
      } else {
        setErrorText('Không thể sao chép nội dung vào Clipboard.');
      }
    }
  };

  const handlePaste = async () => {
    try {
      const text = await Clipboard.getStringAsync();
      if (!text || !text.trim()) {
        setErrorText('Clipboard hiện đang trống.');
        setStatusText('Không có dữ liệu để dán');
        return;
      }

      setPastedText(text);
      setInputText(text);
      setErrorText('');
      setStatusText('Đã dán nội dung từ Clipboard');
    } catch (err) {
      if (Platform.OS === 'web' && navigator?.clipboard?.readText) {
        const text = await navigator.clipboard.readText();
        setPastedText(text);
        setInputText(text);
        setErrorText('');
        setStatusText('Đã dán nội dung từ Clipboard (Web)');
      } else {
        setErrorText('Không thể đọc dữ liệu từ Clipboard.');
      }
    }
  };

  const handleClear = () => {
    setInputText('');
    setPastedText('');
    setErrorText('');
    setStatusText('Đã xóa nội dung nhập và kết quả dán');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Text style={styles.title}>Ứng dụng sao chép văn bản</Text>
          <Text style={styles.subtitle}>Bài 3 • Bài tập 2 (expo-clipboard)</Text>

          <TextInput
            style={styles.input}
            multiline
            numberOfLines={4}
            placeholder="Nhập nội dung văn bản tại đây..."
            value={inputText}
            onChangeText={(text) => {
              setInputText(text);
              if (errorText) setErrorText('');
            }}
          />

          <View style={styles.metaRow}>
            <Text style={styles.counter}>Số ký tự: {inputText.length}</Text>
            {errorText ? <Text style={styles.error}>{errorText}</Text> : null}
          </View>

          <ClipboardControls
            onCopy={handleCopy}
            onPaste={handlePaste}
            onClear={handleClear}
          />

          <ClipboardResult pastedText={pastedText} statusText={statusText} />
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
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
    marginBottom: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#94a3b8',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    minHeight: 110,
    textAlignVertical: 'top',
    backgroundColor: '#ffffff',
  },
  metaRow: {
    marginTop: 8,
    gap: 4,
  },
  counter: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '600',
  },
  error: {
    fontSize: 13,
    color: '#dc2626',
    fontWeight: '600',
  },
});
