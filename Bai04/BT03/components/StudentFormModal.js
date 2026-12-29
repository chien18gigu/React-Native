import React, { useEffect, useState } from 'react';
import {
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function StudentFormModal({
  visible,
  classes,
  initialStudent,
  onClose,
  onSubmit,
}) {
  const [classId, setClassId] = useState(null);
  const [code, setCode] = useState('');
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [score, setScore] = useState('8.0');

  useEffect(() => {
    if (initialStudent) {
      setClassId(initialStudent.class_id);
      setCode(initialStudent.code);
      setFullname(initialStudent.fullname);
      setEmail(initialStudent.email);
      setPhone(initialStudent.phone);
      setScore(String(initialStudent.score));
    } else {
      setClassId(classes[0]?.id || null);
      setCode('');
      setFullname('');
      setEmail('');
      setPhone('');
      setScore('8.0');
    }
  }, [initialStudent, classes, visible]);

  const handleSave = async () => {
    try {
      await onSubmit({
        class_id: classId,
        code,
        fullname,
        email,
        phone,
        score: Number(score),
      });
    } catch (err) {
      const msg = err.message || 'Dữ liệu không hợp lệ.';
      if (Platform.OS === 'web' && typeof window !== 'undefined') window.alert(msg);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.heading}>
            {initialStudent ? 'Sửa sinh viên' : 'Thêm sinh viên'}
          </Text>

          <Text style={styles.label}>Lớp học</Text>
          <View style={styles.chipRow}>
            {classes.map((cls) => (
              <TouchableOpacity
                key={cls.id}
                style={[styles.chip, classId === cls.id && styles.chipActive]}
                onPress={() => setClassId(cls.id)}
              >
                <Text style={[styles.chipText, classId === cls.id && styles.chipTextActive]}>
                  {cls.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Mã sinh viên</Text>
          <TextInput value={code} onChangeText={setCode} placeholder="SV021" style={styles.input} />

          <Text style={styles.label}>Họ và tên</Text>
          <TextInput
            value={fullname}
            onChangeText={setFullname}
            placeholder="Nguyễn Văn A"
            style={styles.input}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="a.nv@edu.vn"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          <Text style={styles.label}>Số điện thoại</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="0901234567"
            keyboardType="phone-pad"
            style={styles.input}
          />

          <Text style={styles.label}>Điểm (0 - 10)</Text>
          <TextInput
            value={score}
            onChangeText={setScore}
            placeholder="8.5"
            keyboardType="decimal-pad"
            style={styles.input}
          />

          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>Hủy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveText}>Lưu</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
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
