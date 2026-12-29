import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const EMPTY_FORM = {
  studentId: '',
  fullName: '',
  className: '',
  email: '',
  hobbies: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ProfileForm({
  initialData,
  isEditing,
  onSubmit,
  onCancelEdit,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        studentId: initialData.studentId || '',
        fullName: initialData.fullName || '',
        className: initialData.className || '',
        email: initialData.email || '',
        hobbies: initialData.hobbies || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [initialData, isEditing]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.studentId.trim()) nextErrors.studentId = 'Vui lòng nhập mã sinh viên.';
    if (!form.fullName.trim()) nextErrors.fullName = 'Vui lòng nhập họ tên.';
    if (!form.className.trim()) nextErrors.className = 'Vui lòng nhập lớp.';
    if (!form.email.trim()) {
      nextErrors.email = 'Vui lòng nhập email.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Định dạng email chưa hợp lệ.';
    }
    if (!form.hobbies.trim()) nextErrors.hobbies = 'Vui lòng nhập sở thích.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSavePress = () => {
    if (!validate()) return;
    onSubmit({
      studentId: form.studentId.trim(),
      fullName: form.fullName.trim(),
      className: form.className.trim(),
      email: form.email.trim(),
      hobbies: form.hobbies.trim(),
    });
    if (!isEditing) {
      setForm(EMPTY_FORM);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>
        {isEditing ? 'Cập nhật hồ sơ cá nhân' : 'Nhập hồ sơ cá nhân'}
      </Text>

      <Field
        label="Mã sinh viên *"
        placeholder="VD: SV2026001"
        value={form.studentId}
        error={errors.studentId}
        onChangeText={(v) => setField('studentId', v)}
      />

      <Field
        label="Họ và tên *"
        placeholder="VD: A Chiến"
        value={form.fullName}
        error={errors.fullName}
        onChangeText={(v) => setField('fullName', v)}
      />

      <Field
        label="Lớp *"
        placeholder="VD: CNTT-K18"
        value={form.className}
        error={errors.className}
        onChangeText={(v) => setField('className', v)}
      />

      <Field
        label="Email *"
        placeholder="VD: chien.a@university.edu.vn"
        value={form.email}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        onChangeText={(v) => setField('email', v)}
      />

      <Field
        label="Sở thích *"
        placeholder="VD: Đọc sách, lập trình, bóng đá"
        value={form.hobbies}
        error={errors.hobbies}
        multiline
        onChangeText={(v) => setField('hobbies', v)}
      />

      <View style={styles.actions}>
        <TouchableOpacity style={styles.primaryBtn} onPress={handleSavePress}>
          <Text style={styles.primaryBtnText}>
            {isEditing ? 'Lưu cập nhật' : 'Lưu hồ sơ'}
          </Text>
        </TouchableOpacity>

        {isEditing && (
          <TouchableOpacity style={styles.secondaryBtn} onPress={onCancelEdit}>
            <Text style={styles.secondaryBtnText}>Hủy</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

function Field({ label, error, multiline, ...inputProps }) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          multiline && styles.textArea,
          error && styles.inputError,
        ]}
        placeholderTextColor="#94a3b8"
        multiline={multiline}
        {...inputProps}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 14,
  },
  fieldGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
    backgroundColor: '#f8fafc',
  },
  textArea: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  errorText: {
    color: '#dc2626',
    fontSize: 12,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: '#1d4ed8',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  secondaryBtn: {
    paddingHorizontal: 18,
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#ffffff',
  },
  secondaryBtnText: {
    color: '#334155',
    fontWeight: '600',
    fontSize: 14,
  },
});
