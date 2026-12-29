import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import ClassManagerModal from './components/ClassManagerModal';
import StudentFormModal from './components/StudentFormModal';
import {
  addClass,
  addStudent,
  deleteClass,
  deleteStudent,
  getClassesWithStats,
  getStudents,
  initDatabase,
  seedSampleDataIfEmpty,
  updateClass,
  updateStudent,
} from './db/studentDb';

export default function App() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedClassId, setSelectedClassId] = useState('ALL');
  const [sortBy, setSortBy] = useState('fullname'); // 'fullname' | 'score'
  const [studentModalVisible, setStudentModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [classModalVisible, setClassModalVisible] = useState(false);
  const [status, setStatus] = useState('Đang khởi tạo SQLite...');

  const refreshAll = useCallback(async () => {
    const [clsList, stuList] = await Promise.all([
      getClassesWithStats(),
      getStudents({ search, classId: selectedClassId, sortBy }),
    ]);
    setClasses(clsList);
    setStudents(stuList);
  }, [search, selectedClassId, sortBy]);

  useEffect(() => {
    (async () => {
      const info = await initDatabase();
      await seedSampleDataIfEmpty();
      await refreshAll();
      setStatus(`Sẵn sàng (${info.mode})`);
    })();
  }, []);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  const handleSaveStudent = async (payload) => {
    if (editingStudent) {
      await updateStudent(editingStudent.id, payload);
      setStatus(`Đã cập nhật ${payload.code}`);
    } else {
      await addStudent(payload);
      setStatus(`Đã thêm ${payload.code}`);
    }
    setStudentModalVisible(false);
    setEditingStudent(null);
    await refreshAll();
  };

  const confirmDeleteStudent = (student) => {
    const run = async () => {
      await deleteStudent(student.id);
      setStatus(`Đã xóa ${student.code}`);
      await refreshAll();
    };
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      if (window.confirm(`Xóa sinh viên ${student.code} - ${student.fullname}?`)) run();
      return;
    }
    Alert.alert('Xác nhận xóa', `Xóa sinh viên ${student.code} - ${student.fullname}?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: run },
    ]);
  };

  const confirmDeleteClass = (cls) => {
    const run = async () => {
      await deleteClass(cls.id);
      if (Number(selectedClassId) === Number(cls.id)) setSelectedClassId('ALL');
      setStatus(`Đã xóa lớp ${cls.name}`);
      await refreshAll();
    };
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      if (window.confirm(`Xóa lớp ${cls.name} và toàn bộ sinh viên thuộc lớp này?`)) run();
      return;
    }
    Alert.alert('Xác nhận xóa lớp', `Xóa lớp ${cls.name} và sinh viên liên quan?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: run },
    ]);
  };

  const renderStudent = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <Text style={styles.code}>{item.code}</Text>
        <Text style={styles.classBadge}>{item.class_name}</Text>
        <Text style={styles.score}>ĐTB: {item.score}</Text>
      </View>
      <Text style={styles.name}>{item.fullname}</Text>
      <Text style={styles.meta}>
        {item.email} • {item.phone}
      </Text>
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => {
            setEditingStudent(item);
            setStudentModalVisible(true);
          }}
        >
          <Text style={styles.editText}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.delBtn} onPress={() => confirmDeleteStudent(item)}>
          <Text style={styles.delText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>StudentApp</Text>
        <Text style={styles.status}>
          {status} • {classes.length} lớp • Hiển thị {students.length} SV
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterChip, selectedClassId === 'ALL' && styles.filterActive]}
            onPress={() => setSelectedClassId('ALL')}
          >
            <Text style={[styles.filterText, selectedClassId === 'ALL' && styles.filterTextActive]}>
              Tất cả lớp
            </Text>
          </TouchableOpacity>
          {classes.map((cls) => {
            const active = Number(selectedClassId) === Number(cls.id);
            return (
              <TouchableOpacity
                key={cls.id}
                style={[styles.filterChip, active && styles.filterActive]}
                onPress={() => setSelectedClassId(cls.id)}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>
                  {cls.name} ({cls.student_count} • {cls.avg_score})
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Tìm theo mã hoặc họ tên sinh viên..."
          style={styles.search}
        />

        <View style={styles.toolbar}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => {
              setEditingStudent(null);
              setStudentModalVisible(true);
            }}
          >
            <Text style={styles.btnText}>+ Thêm SV</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => setClassModalVisible(true)}>
            <Text style={styles.btnText}>Lớp & Thống kê</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.sortBtn}
            onPress={() => setSortBy((s) => (s === 'fullname' ? 'score' : 'fullname'))}
          >
            <Text style={styles.sortText}>
              Sắp xếp: {sortBy === 'fullname' ? 'Tên' : 'Điểm'}
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={students}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderStudent}
          contentContainerStyle={{ gap: 10, paddingBottom: 24 }}
          ListEmptyComponent={<Text style={styles.empty}>Không có sinh viên phù hợp.</Text>}
        />

        <StudentFormModal
          visible={studentModalVisible}
          classes={classes}
          initialStudent={editingStudent}
          onClose={() => {
            setStudentModalVisible(false);
            setEditingStudent(null);
          }}
          onSubmit={handleSaveStudent}
        />

        <ClassManagerModal
          visible={classModalVisible}
          classes={classes}
          onClose={() => setClassModalVisible(false)}
          onAddClass={async (n) => {
            await addClass(n);
            await refreshAll();
          }}
          onUpdateClass={async (id, n) => {
            await updateClass(id, n);
            await refreshAll();
          }}
          onDeleteClass={confirmDeleteClass}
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
  filterRow: { gap: 8, paddingVertical: 2 },
  filterChip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  filterActive: { backgroundColor: '#0f172a', borderColor: '#0f172a' },
  filterText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  filterTextActive: { color: '#ffffff' },
  search: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  toolbar: { flexDirection: 'row', gap: 8 },
  primaryBtn: { flex: 1, backgroundColor: '#1d4ed8', paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  secondaryBtn: { flex: 1.2, backgroundColor: '#0f766e', paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  sortBtn: { flex: 1, backgroundColor: '#e2e8f0', paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#ffffff', fontWeight: '700', fontSize: 12 },
  sortText: { color: '#0f172a', fontWeight: '700', fontSize: 12 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 4,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  code: { fontSize: 12, fontWeight: '800', color: '#1d4ed8' },
  classBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0f766e',
    backgroundColor: '#ccfbf1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  score: { marginLeft: 'auto', fontSize: 12, fontWeight: '800', color: '#0f172a' },
  name: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  meta: { fontSize: 12, color: '#475569' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 4 },
  editBtn: { backgroundColor: '#f1f5f9', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  editText: { fontSize: 12, fontWeight: '700', color: '#0f172a' },
  delBtn: { backgroundColor: '#fee2e2', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  delText: { fontSize: 12, fontWeight: '700', color: '#dc2626' },
  empty: { textAlign: 'center', color: '#64748b', paddingVertical: 28 },
});
