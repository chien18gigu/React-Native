import React, { useEffect, useState } from 'react';
import {
  Modal,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CATEGORIES } from '../storage/notesFileStorage';

export default function NoteFormModal({ visible, initialNote, onClose, onSubmit }) {
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);

  useEffect(() => {
    if (initialNote) {
      setCode(initialNote.id);
      setTitle(initialNote.title);
      setContent(initialNote.content);
      setCategory(initialNote.category);
    } else {
      setCode(`NT-${String(Date.now()).slice(-4)}`);
      setTitle('');
      setContent('');
      setCategory(CATEGORIES[0]);
    }
  }, [initialNote, visible]);

  const handleSave = () => {
    if (!title.trim()) {
      const msg = 'Vui lòng nhập tiêu đề ghi chú.';
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        window.alert(msg);
      }
      return;
    }
    onSubmit({
      id: (code.trim() || `NT-${Date.now()}`).toUpperCase(),
      title: title.trim(),
      content: content.trim(),
      category,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Text style={styles.heading}>
            {initialNote ? 'Sửa ghi chú' : 'Thêm ghi chú mới'}
          </Text>

          <Text style={styles.label}>Mã ghi chú</Text>
          <TextInput
            value={code}
            onChangeText={setCode}
            editable={!initialNote}
            style={[styles.input, initialNote && styles.disabledInput]}
          />

          <Text style={styles.label}>Tiêu đề</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Nhập tiêu đề..."
            style={styles.input}
          />

          <Text style={styles.label}>Danh mục</Text>
          <View style={styles.chipRow}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, category === cat && styles.chipActive]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Nội dung</Text>
          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder="Nhập nội dung ghi chú..."
            multiline
            numberOfLines={5}
            style={[styles.input, styles.textarea]}
          />

          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>Hủy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveText}>Lưu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  container: { padding: 16, gap: 8 },
  heading: { fontSize: 22, fontWeight: '800', color: '#0f172a', marginBottom: 6 },
  label: { fontSize: 13, fontWeight: '700', color: '#334155', marginTop: 4 },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
  },
  disabledInput: { backgroundColor: '#e2e8f0', color: '#64748b' },
  textarea: { minHeight: 120, textAlignVertical: 'top' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#ffffff',
  },
  chipActive: { backgroundColor: '#1d4ed8', borderColor: '#1d4ed8' },
  chipText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  chipTextActive: { color: '#ffffff' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  cancelBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#94a3b8',
    alignItems: 'center',
  },
  cancelText: { fontWeight: '700', color: '#334155' },
  saveBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    backgroundColor: '#1d4ed8',
    alignItems: 'center',
  },
  saveText: { fontWeight: '800', color: '#ffffff' },
});
