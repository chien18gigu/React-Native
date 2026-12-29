import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileCard({ profile, onEdit, onDelete }) {
  if (!profile) {
    return (
      <View style={styles.emptyCard}>
        <Text style={styles.emptyTitle}>Chưa có hồ sơ nào được lưu</Text>
        <Text style={styles.emptySub}>
          Điền đầy đủ thông tin ở biểu mẫu phía trên và bấm Lưu hồ sơ.
        </Text>
      </View>
    );
  }

  const initials = profile.fullName
    .split(' ')
    .slice(-2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials || 'SV'}</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{profile.fullName}</Text>
          <Text style={styles.badge}>MSSV: {profile.studentId}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <Row label="Lớp" value={profile.className} />
      <Row label="Email" value={profile.email} />
      <Row label="Sở thích" value={profile.hobbies} />

      {profile.updatedAt && (
        <Text style={styles.metaTime}>
          Cập nhật: {new Date(profile.updatedAt).toLocaleString('vi-VN')}
        </Text>
      )}

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.editBtn} onPress={onEdit}>
          <Text style={styles.editText}>Cập nhật</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
          <Text style={styles.deleteText}>Xóa hồ sơ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  emptyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#94a3b8',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#334155',
  },
  emptySub: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 6,
    textAlign: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#1d4ed8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 18,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  badge: {
    fontSize: 13,
    color: '#1d4ed8',
    fontWeight: '600',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 8,
  },
  rowLabel: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '600',
    width: 78,
  },
  rowValue: {
    flex: 1,
    fontSize: 14,
    color: '#0f172a',
    textAlign: 'right',
  },
  metaTime: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 6,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  editBtn: {
    flex: 1,
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#93c5fd',
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: 'center',
  },
  editText: {
    color: '#1d4ed8',
    fontWeight: '700',
  },
  deleteBtn: {
    flex: 1,
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fca5a5',
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: 'center',
  },
  deleteText: {
    color: '#dc2626',
    fontWeight: '700',
  },
});
