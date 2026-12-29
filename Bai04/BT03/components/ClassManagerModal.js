import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ClassManagerModal({
  visible,
  classes,
  onClose,
  onAddClass,
  onUpdateClass,
  onDeleteClass,
}) {
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);

  const notify = (msg) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') window.alert(msg);
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      notify('Vui lòng nhập tên lớp.');
      return;
    }
    try {
      if (editingId) {
        await onUpdateClass(editingId, name.trim());
      } else {
        await onAddClass(name.trim());
      }
      setName('');
      setEditingId(null);
    } catch (err) {
      notify(err.message || 'Không thể lưu lớp học.');
    }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <View style={styles.top}>
            <Text style={styles.heading}>Quản lý lớp & Thống kê</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeText}>Đóng</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formRow}>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Tên lớp (vd: CNTT-K19A)"
              style={styles.input}
            />
            <TouchableOpacity style={styles.addBtn} onPress={handleSubmit}>
              <Text style={styles.btnText}>{editingId ? 'Cập nhật' : 'Thêm'}</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={classes}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={{ gap: 10, paddingBottom: 24 }}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.className}>{item.name}</Text>
                  <Text style={styles.stats}>
                    Sĩ số: {item.student_count} • ĐTB: {item.avg_score}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.editBtn}
                  onPress={() => {
                    setEditingId(item.id);
                    setName(item.name);
                  }}
                >
                  <Text style={styles.editText}>Sửa</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.delBtn}
                  onPress={() => onDeleteClass(item)}
                >
                  <Text style={styles.delText}>Xóa</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  container: { flex: 1, padding: 16, gap: 12 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heading: { fontSize: 20, fontWeight: '800', color: '#0f172a' },
  closeText: { fontSize: 15, fontWeight: '700', color: '#1d4ed8' },
  formRow: { flexDirection: 'row', gap: 8 },
  input: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addBtn: {
    backgroundColor: '#1d4ed8',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 10,
  },
  btnText: { color: '#ffffff', fontWeight: '700' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  className: { fontSize: 15, fontWeight: '800', color: '#0f172a' },
  stats: { fontSize: 12, color: '#475569', marginTop: 2 },
  editBtn: { backgroundColor: '#f1f5f9', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  editText: { fontSize: 12, fontWeight: '700', color: '#0f172a' },
  delBtn: { backgroundColor: '#fee2e2', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  delText: { fontSize: 12, fontWeight: '700', color: '#dc2626' },
});
