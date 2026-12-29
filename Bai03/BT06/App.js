import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  AppState,
  Clipboard,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import NoteEditor, { CATEGORIES } from './components/NoteEditor';
import SwipeNoteItem from './components/SwipeNoteItem';
import {
  clearDraft,
  loadDraft,
  loadNotes,
  saveDraft,
  saveNotes,
} from './storage/notesStorage';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [draft, setDraft] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [onlyImportant, setOnlyImportant] = useState(false);
  const [bannerMsg, setBannerMsg] = useState('');

  const draftRef = useRef(null);
  const editingRef = useRef(null);

  useEffect(() => {
    draftRef.current = draft;
  }, [draft]);

  useEffect(() => {
    editingRef.current = editingNote;
  }, [editingNote]);

  useEffect(() => {
    (async () => {
      const [savedNotes, savedDraft] = await Promise.all([
        loadNotes(),
        loadDraft(),
      ]);
      setNotes(savedNotes);
      if (savedDraft) {
        setDraft(savedDraft);
        setBannerMsg('Đã khôi phục nội dung ghi chú đang soạn trước đó.');
      }
    })();

    const sub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'background' || nextState === 'inactive') {
        const currentDraft = draftRef.current;
        if (
          !editingRef.current &&
          currentDraft &&
          (currentDraft.title?.trim() || currentDraft.content?.trim())
        ) {
          saveDraft(currentDraft);
        }
      }
    });

    return () => sub.remove();
  }, []);

  const showAlert = (title, message) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const handleSaveNote = async (item) => {
    const exists = notes.some((n) => n.id === item.id);
    const nextNotes = exists
      ? notes.map((n) => (n.id === item.id ? item : n))
      : [item, ...notes];

    setNotes(nextNotes);
    await saveNotes(nextNotes);

    if (!exists) {
      setDraft(null);
      await clearDraft();
    }
    setEditingNote(null);
    setBannerMsg(exists ? 'Đã cập nhật ghi chú.' : 'Đã lưu ghi chú offline.');
  };

  const handleToggleImportant = async (id) => {
    const nextNotes = notes.map((n) =>
      n.id === id ? { ...n, important: !n.important } : n
    );
    setNotes(nextNotes);
    await saveNotes(nextNotes);
  };

  const performDelete = async (id) => {
    const nextNotes = notes.filter((n) => n.id !== id);
    setNotes(nextNotes);
    await saveNotes(nextNotes);
    if (editingNote?.id === id) setEditingNote(null);
    setBannerMsg('Đã xóa ghi chú.');
  };

  const handleDeleteRequest = (note) => {
    const title = 'Xác nhận xóa ghi chú';
    const message = `Bạn có chắc muốn xóa "${note.title}"?`;

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      if (window.confirm(`${title}\n\n${message}`)) {
        performDelete(note.id);
      }
      return;
    }

    Alert.alert(title, message, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => performDelete(note.id),
      },
    ]);
  };

  const handleCopyNote = async (note) => {
    const text = `${note.title}\n${note.content || ''}`.trim();
    try {
      if (
        Platform.OS === 'web' &&
        typeof navigator !== 'undefined' &&
        navigator.clipboard?.writeText
      ) {
        await navigator.clipboard.writeText(text);
      } else {
        Clipboard.setString(text);
      }
      showAlert('Đã sao chép', 'Nội dung ghi chú đã được đưa vào Clipboard.');
    } catch {
      Clipboard.setString(text);
      showAlert('Đã sao chép', 'Nội dung ghi chú đã được sao chép.');
    }
  };

  const handlePasteFromClipboard = async () => {
    try {
      if (
        Platform.OS === 'web' &&
        typeof navigator !== 'undefined' &&
        navigator.clipboard?.readText
      ) {
        const text = await navigator.clipboard.readText();
        return text || '';
      }
      const text = await Clipboard.getString();
      return text || '';
    } catch {
      showAlert('Thông báo', 'Không thể đọc Clipboard trên thiết bị hiện tại.');
      return '';
    }
  };

  const filteredNotes = useMemo(() => {
    return notes.filter((n) => {
      const matchCat =
        selectedCategory === 'Tất cả' || n.category === selectedCategory;
      const matchImp = !onlyImportant || n.important;
      const q = searchText.trim().toLowerCase();
      const matchQuery =
        !q ||
        n.title.toLowerCase().includes(q) ||
        (n.content || '').toLowerCase().includes(q);
      return matchCat && matchImp && matchQuery;
    });
  }, [notes, selectedCategory, onlyImportant, searchText]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>OfflineNoteApp</Text>
        <Text style={styles.subtitle}>
          Vuốt phải: ★ Quan trọng • Vuốt trái: Xóa • Tự lưu bản nháp khi nền
        </Text>

        {bannerMsg ? (
          <View style={styles.banner}>
            <Text style={styles.bannerText}>{bannerMsg}</Text>
          </View>
        ) : null}

        <NoteEditor
          editingNote={editingNote}
          draftValue={draft}
          onSave={handleSaveNote}
          onCancelEdit={() => setEditingNote(null)}
          onDraftChange={(nextDraft) => {
            setDraft(nextDraft);
            saveDraft(nextDraft);
          }}
          onPasteFromClipboard={handlePasteFromClipboard}
        />

        <View style={styles.filterBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm ghi chú..."
            placeholderTextColor="#94a3b8"
            value={searchText}
            onChangeText={setSearchText}
          />

          <View style={styles.chipRow}>
            {['Tất cả', ...CATEGORIES].map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.chip,
                  selectedCategory === cat && styles.chipActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedCategory === cat && styles.chipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={[styles.chip, onlyImportant && styles.impActive]}
              onPress={() => setOnlyImportant((prev) => !prev)}
            >
              <Text
                style={[styles.chipText, onlyImportant && styles.chipTextActive]}
              >
                ★ Quan trọng
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Danh sách ghi chú ({filteredNotes.length}/{notes.length})
        </Text>

        {filteredNotes.length === 0 ? (
          <Text style={styles.empty}>Không có ghi chú phù hợp.</Text>
        ) : (
          filteredNotes.map((note) => (
            <SwipeNoteItem
              key={note.id}
              note={note}
              onEdit={(item) => setEditingNote(item)}
              onDelete={handleDeleteRequest}
              onToggleImportant={handleToggleImportant}
              onCopy={handleCopyNote}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  container: {
    padding: 16,
    paddingBottom: 36,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 12,
    color: '#475569',
    marginTop: 4,
    marginBottom: 12,
  },
  banner: {
    backgroundColor: '#dbeafe',
    borderColor: '#93c5fd',
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    marginBottom: 12,
  },
  bannerText: {
    color: '#1e3a8a',
    fontSize: 12,
    fontWeight: '600',
  },
  filterBox: {
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  chipActive: {
    backgroundColor: '#0f172a',
    borderColor: '#0f172a',
  },
  impActive: {
    backgroundColor: '#d97706',
    borderColor: '#d97706',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  chipTextActive: {
    color: '#ffffff',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 10,
  },
  empty: {
    textAlign: 'center',
    color: '#64748b',
    paddingVertical: 24,
  },
});
