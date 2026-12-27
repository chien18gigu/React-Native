import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { DAYS, SCHEDULES } from './data/scheduleData';
import Header from './components/Header';
import DaySelector from './components/DaySelector';
import ScheduleCard from './components/ScheduleCard';
import EmptySchedule from './components/EmptySchedule';

export default function App() {
  const [selectedDay, setSelectedDay] = useState('T2');

  const currentDayInfo = DAYS.find((d) => d.key === selectedDay);

  const daySchedules = useMemo(
    () => SCHEDULES.filter((item) => item.day === selectedDay),
    [selectedDay]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        appName="ScheduleApp"
        studentName="A Chiến"
        totalClasses={SCHEDULES.length}
      />

      <DaySelector
        days={DAYS}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
        schedules={SCHEDULES}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{currentDayInfo?.fullName}</Text>
          <Text style={styles.countText}>{daySchedules.length} buổi học</Text>
        </View>

        {daySchedules.length === 0 ? (
          <EmptySchedule dayName={currentDayInfo?.fullName || selectedDay} />
        ) : (
          daySchedules.map((item) => <ScheduleCard key={item.id} item={item} />)
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16, paddingBottom: 28 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#0f172a' },
  countText: { fontSize: 13, fontWeight: '700', color: '#1d4ed8' },
});
