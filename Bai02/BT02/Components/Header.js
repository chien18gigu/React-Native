import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Header({ greeting, studentName, studentId, major }) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.greeting}>{greeting}</Text>
          <Text style={styles.appBadge}>LearningApp</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AC</Text>
        </View>
      </View>

      <View style={styles.studentCard}>
        <Text style={styles.studentName}>{studentName}</Text>
        <Text style={styles.studentMeta}>
          MSSV: {studentId} • {major}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1d4ed8',
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 22,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  greeting: {
    color: '#dbeafe',
    fontSize: 14,
  },
  appBadge: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#1d4ed8',
    fontWeight: 'bold',
    fontSize: 15,
  },
  studentCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: 14,
    padding: 12,
  },
  studentName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  studentMeta: {
    color: '#e0e7ff',
    fontSize: 13,
    marginTop: 4,
  },
});
