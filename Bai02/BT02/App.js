import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Header from './components/Header';
import StatCard from './components/StatCard';
import CourseCard from './components/CourseCard';
import BottomMenu from './components/BottomMenu';

const COURSES = [
  {
    id: '1',
    title: 'Lập trình React Native',
    instructor: 'Trần Ngọc Minh',
    progress: 75,
    tag: 'Đang học',
  },
  
];

function Home() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0].title);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Header
            greeting="Chào buổi chiều,"
            studentName="A Chiến"
            studentId="CDCNTT18B04"
            major="Công nghệ thông tin"
          />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Thống kê khóa học</Text>
            <View style={styles.statsRow}>
              <StatCard label="Đang học" value="3" accentColor="#2563eb" />
              <StatCard label="Hoàn thành" value="1" accentColor="#16a34a" />
              <StatCard label="Tín chỉ" value="9" accentColor="#d97706" />
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Danh sách môn học</Text>
              <Text style={styles.activeHint}>Tab: {activeTab}</Text>
            </View>

            {COURSES.map((course) => (
              <CourseCard
                key={course.id}
                title={course.title}
                instructor={course.instructor}
                progress={course.progress}
                tag={course.tag}
                onPress={() => setSelectedCourse(course.title)}
              />
            ))}

            <View style={styles.noticeBox}>
              <Text style={styles.noticeText}>
                Môn đang chọn: <Text style={styles.noticeBold}>{selectedCourse}</Text>
              </Text>
            </View>
          </View>
        </ScrollView>

        <BottomMenu activeTab={activeTab} onSelectTab={setActiveTab} />
      </View>
    </SafeAreaView>
  );
}

export default Home;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 10,
  },
  activeHint: {
    fontSize: 12,
    color: '#1d4ed8',
    fontWeight: '600',
    marginBottom: 10,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  noticeBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  noticeText: {
    fontSize: 13,
    color: '#1e3a8a',
  },
  noticeBold: {
    fontWeight: '700',
  },
});
