import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import CategorySummaryBar from './components/CategorySummaryBar';
import NoteFormModal from './components/NoteFormModal';
import {
  buildSampleNotes,
  CATEGORIES,
  createBackupFile,
  listBackups,
  loadNotesFromFile,
  restoreFromBackup,
  saveNotesToFile,
} from './storage/notesFileStorage';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [statusMsg, setStatusMsg] = useState('Đang tải notes.json...');
  const [backups, setBackups] = useState([]);

  const notify = (title, message) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const refreshBackups = async () => {
    try {
      const list = await listBackups();
      setBackups(list);
    } catch {
      setBackups([]);
    }
  };

  useEffect(() => {
    (async () => {
      const { notes: loaded, recovered, reason } = await loadNotesFromFile();
      setNotes(loaded);
      setStatusMsg(
        recovered
          ? reason
          : `Đã đọc ${loaded.length} ghi chú từ notes.json.`
      );
      await refreshBackups();
    })();
  }, []);

  const categoryCounts = useMemo(() => {
    const byCategory = CATEGORIES.map((cat) => ({
      category: cat,
      count: notes.filter((n) => n.category === cat).length,
    }));
    return { total: notes.length, byCategory };
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notes.filter((n) => {
      const matchCat = selectedCategory === 'Tất cả' || n.category === selectedCategory;
      const matchQuery =
        !q ||
        n.id.toLowerCase().includes(q) ||
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [notes, search, selectedCategory]);

  const handleSaveNote = async (item) => {
    const exists = notes.some((n) => n.id === item.id);
    const next = exists
      ? notes.map((n) => (n.id === item.id ? item : n))
      : [item, ...notes];
    const saved = await saveNotesToFile(next);
    setNotes(saved);
    setModalVisible(false);
    setEditingNote(null);
    setStatusMsg(exists ? `Đã cập nhật ${item.id}` : `Đã thêm ${item.id}`);
  };

  const performDelete = async (id) => {
    const next = notes.filter((n) => n.id !== id);
    const saved = await saveNotesToFile(next);
    setNotes(saved);
    setStatusMsg(`Đã xóa ghi chú ${id}`);
  };

  const handleDeleteConfirm = (note) => {
    const title = 'Xác nhận xóa';
    const message = `Xóa ghi chú [${note.id}] "${note.title}"?`;
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      if (window.confirm(`${title}\n\n${message}`)) performDelete(note.id);
      return;
    }
    Alert.alert(title, message, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => performDelete(note.id) },
    ]);
  };

  const handleBackup = async () => {
    const uri = await createBackupFile(notes);
    await refreshBackups();
    setStatusMsg('Đã sao lưu dữ liệu thành công.');
    notify('Sao lưu hoàn tất', `Đã tạo bản sao lưu:\n${uri}`);
  };

  const handleRestoreLatest = async () => {
    const list = await listBackups();
    if (!list.length) {
      notify('Chưa có bản sao lưu', 'Hãy bấm "Sao lưu" trước khi khôi phục.');
      return;
    }
    const latest = list[0];
    const restored = await restoreFromBackup(latest.uri);
    setNotes(restored);
    setStatusMsg(`Đã khôi phục ${restored.length} ghi chú từ ${latest.name}`);
    notify('Khôi phục thành công', `Đã khôi phục từ ${latest.name}.`);
  };

  const handleClearAll = async () => {
    const saved = await saveNotesToFile([]);
    setNotes(saved);
    setStatusMsg('Đã xóa toàn bộ ghi chú trong notes.json.');
  };

  const handleSeedSamples = async () => {
    const samples = buildSampleNotes(10);
    const saved = await saveNotesToFile(samples);
    setNotes(saved);
    setStatusMsg('Đã tạo 10 ghi chú mẫu và lưu vào notes.json.');
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <Text style={styles.code}>{item.id}</Text>
        <Text style={styles.category}>{item.category}</Text>
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardContent} numberOfLines={2}>
        {item.content}
      </Text>
      <Text style={styles.date}>
        Cập nhật: {new Date(item.updatedAt).toLocaleString('vi-VN')}
      </Text>
      <View style={styles.cardActions}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => {
            setEditingNote(item);
            setModalVisible(true);
          }}
        >
          <Text style={styles.editText}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.delBtn} onPress={() => handleDeleteConfirm(item)}>
          <Text style={styles.delText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>NotebookApp</Text>
        <Text style={styles.status}>{statusMsg} • Bản sao lưu: {backups.length}</Text>

        <CategorySummaryBar
          counts={categoryCounts}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Tìm theo mã, tiêu đề hoặc nội dung..."
          style={styles.search}
        />

        <View style={styles.toolbar}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => {
              setEditingNote(null);
              setModalVisible(true);
            }}
          >
            <Text style={styles.btnText}>+ Thêm</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleBackup}>
            <Text style={styles.btnText}>Sao lưu</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleRestoreLatest}>
            <Text style={styles.btnText}>Khôi phục</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.toolbar}>
          <TouchableOpacity style={styles.seedBtn} onPress={handleSeedSamples}>
            <Text style={styles.seedText}>Tạo 10 ghi chú mẫu</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.clearBtn} onPress={handleClearAll}>
            <Text style={styles.delText}>Xóa hết</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.empty}>Chưa có ghi chú nào trong notes.json.</Text>
          }
        />

        <NoteFormModal
          visible={modalVisible}
          initialNote={editingNote}
          onClose={() => {
            setModalVisible(false);
            setEditingNote(null);
          }}
          onSubmit={handleSaveNote}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f1f5f9' },
  container: { flex: 1, padding: 16, gap: 10 },
  title: { fontSize: 24, fontWeight: '800', color: '#0f172a' },
  status: { fontSize: 12, color: '#475569', fontWeight: '600' },
  search: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  toolbar: { flexDirection: 'row', gap: 8 },
  primaryBtn: {
    flex: 1,
    backgroundColor: '#1d4ed8',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: '#0f766e',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: { color: '#ffffff', fontWeight: '700', fontSize: 13 },
  seedBtn: {
    flex: 2,
    backgroundColor: '#e0e7ff',
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  seedText: { color: '#1e3a8a', fontWeight: '700', fontSize: 12 },
  clearBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ef4444',
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  listContent: { paddingBottom: 28, gap: 10 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 5,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between' },
  code: { fontSize: 12, fontWeight: '800', color: '#1d4ed8' },
  category: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0f766e',
    backgroundColor: '#ccfbf1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  cardContent: { fontSize: 13, color: '#475569' },
  date: { fontSize: 11, color: '#64748b' },
  cardActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 4 },
  editBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
  },
  editText: { fontSize: 12, fontWeight: '700', color: '#0f172a' },
  delBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#fee2e2',
  },
  delText: { fontSize: 12, fontWeight: '700', color: '#dc2626' },
  empty: { textAlign: 'center', color: '#64748b', paddingVertical: 30 },
});
