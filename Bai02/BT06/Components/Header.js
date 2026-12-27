import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Header({ appName, studentName, totalClasses }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.appName}>{appName}</Text>
        <Text style={styles.student}>Sinh viên: {studentName}</Text>
      </View>
      <View style={styles.pill}>
        <Text style={styles.pillText}>{totalClasses} môn</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 18,
    paddingVertical: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: { color: '#ffffff', fontSize: 22, fontWeight: '900' },
  student: { color: '#cbd5e1', fontSize: 13, marginTop: 4 },
  pill: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  pillText: { color: '#93c5fd', fontSize: 12, fontWeight: '700' },
});
