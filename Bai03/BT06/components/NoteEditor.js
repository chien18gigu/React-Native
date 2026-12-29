import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export const CATEGORIES = ['Học tập', 'Công việc', 'Cá nhân'];

export default function NoteEditor({
  editingNote,
  draftValue,
  onSave,
  onCancelEdit,
  onDraftChange,
  onPasteFromClipboard,
}) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title || '');
      setContent(editingNote.content || '');
      setCategory(editingNote.category || 'Học tập');
      setError('');
    } else if (draftValue) {
      setTitle(draftValue.title || '');
      setContent(draftValue.content || '');
      setCategory(draftValue.category || 'Học tập');
      setError('');
    } else {
      setTitle('');
      setContent('');
      setCategory('Học tập');
      setError('');
    }
  }, [editingNote, draftValue]);

  const updateDraft = (nextTitle, nextContent, nextCategory) => {
    if (!editingNote && typeof onDraftChange === 'function') {
      onDraftChange({
        title: nextTitle,
        content: nextContent,
        category: nextCategory,
      });
    }
  };

  const handlePaste = async () => {
    const text = await onPasteFromClipboard();
    if (!text) return;
    const nextContent = content ? `${content}\n${text}` : text;
    setContent(nextContent);
    updateDraft(title, nextContent, category);
    setError('');
  };

  const handleSubmit = () => {
    if (!title.trim() && !content.trim()) {
      setError('Vui lòng nhập tiêu đề hoặc nội dung ghi chú.');
      return;
    }
    onSave({
      id: editingNote?.id || `${Date.now()}`,
      title: title.trim() || 'Ghi chú không tiêu đề',
      content: content.trim(),
      category,
      important: editingNote?.important || false,
      updatedAt: new Date().toLocaleString('vi-VN'),
    });
    Keyboard.dismiss();
    if (!editingNote) {
      setTitle('');
      setContent('');
      setCategory('Học tập');
    }
    setError('');
  };

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.heading}>
          {editingNote ? 'Chỉnh sửa ghi chú' : 'Soạn ghi chú mới'}
        </Text>
        <TouchableOpacity style={styles.pasteBtn} onPress={handlePaste}>
          <Text style={styles.pasteText}>Dán Clipboard</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Tiêu đề ghi chú..."
        placeholderTextColor="#94a3b8"
        value={title}
        onChangeText={(v) => {
          setTitle(v);
          updateDraft(v, content, category);
        }}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Nội dung ghi chú..."
        placeholderTextColor="#94a3b8"
        multiline
        value={content}
        onChangeText={(v) => {
          setContent(v);
          updateDraft(title, v, category);
        }}
      />

      <View style={styles.catRow}>
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, active && styles.catChipActive]}
              onPress={() => {
                setCategory(cat);
                updateDraft(title, content, cat);
              }}
            >
              <Text style={[styles.catText, active && styles.catTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.actions}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSubmit}>
          <Text style={styles.saveText}>
            {editingNote ? 'Cập nhật ghi chú' : 'Lưu ghi chú'}
          </Text>
        </TouchableOpacity>

        {editingNote && (
          <TouchableOpacity style={styles.cancelBtn} onPress={onCancelEdit}>
            <Text style={styles.cancelText}>Hủy</Text>
          </TouchableOpacity>
        )}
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
    borderColor: '#cbd5e1',
    marginBottom: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  pasteBtn: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#93c5fd',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  pasteText: {
    color: '#1d4ed8',
    fontSize: 12,
    fontWeight: '700',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#0f172a',
    backgroundColor: '#f8fafc',
    marginBottom: 10,
  },
  textArea: {
    minHeight: 78,
    textAlignVertical: 'top',
  },
  catRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
    flexWrap: 'wrap',
  },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  catChipActive: {
    backgroundColor: '#1d4ed8',
    borderColor: '#1d4ed8',
  },
  catText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  catTextActive: {
    color: '#ffffff',
  },
  error: {
    color: '#dc2626',
    fontSize: 12,
    marginBottom: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  saveBtn: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  cancelBtn: {
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  cancelText: {
    color: '#334155',
    fontWeight: '600',
  },
});
