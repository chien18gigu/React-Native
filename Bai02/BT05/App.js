import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ProgressCard from './components/ProgressCard';
import ActionButton from './components/ActionButton';
import AnimatedMessage from './components/AnimatedMessage';

export default function App() {
  const [progress, setProgress] = useState(0);
  const [started, setStarted] = useState(false);

  const isCompleted = progress >= 100;

  const handleAction = () => {
    if (!started) {
      setStarted(true);
      setProgress(25);
      return;
    }
    setProgress((prev) => Math.min(100, prev + 25));
  };

  const handleReset = () => {
    setStarted(false);
    setProgress(0);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.appTitle}>AnimateApp</Text>
          <Text style={styles.student}>Sinh viên: A Chiến • Mục tiêu rèn luyện hằng ngày</Text>
        </View>

        <ProgressCard
          title="Luyện React Native & UI Animation"
          subtitle="Hoàn thành 4 phiên thực hành (mỗi phiên +25%)"
          progress={progress}
          targetLabel={
            isCompleted
              ? 'Đã đạt mục tiêu 100% hôm nay!'
              : `Đã hoàn thành ${progress / 25}/4 phiên`
          }
        />

        <View style={styles.actions}>
          <ActionButton
            label={
              isCompleted
                ? 'Đã hoàn thành mục tiêu'
                : started
                  ? 'Tiếp tục (+25%)'
                  : 'Bắt đầu mục tiêu'
            }
            onPress={handleAction}
            disabled={isCompleted}
          />

          <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
            <Text style={styles.resetText}>Đặt lại từ đầu</Text>
          </TouchableOpacity>
        </View>

        <AnimatedMessage
          visible={isCompleted}
          title="Chúc mừng hoàn thành!"
          message="Bạn đã đạt 100% mục tiêu học tập & rèn luyện hôm nay."
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f1f5f9' },
  container: { flex: 1, padding: 16, gap: 16, justifyContent: 'center' },
  header: { marginBottom: 4 },
  appTitle: { fontSize: 26, fontWeight: '900', color: '#0f172a' },
  student: { fontSize: 13, color: '#475569', marginTop: 4 },
  actions: { gap: 10 },
  resetBtn: {
    paddingVertical: 11,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#ffffff',
  },
  resetText: { color: '#334155', fontWeight: '700', fontSize: 14 },
});
