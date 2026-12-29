import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import ProfileCard from './components/ProfileCard';
import ProfileForm from './components/ProfileForm';
import { loadProfile, removeProfile, saveProfile } from './storage/profileStorage';

export default function App() {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const saved = await loadProfile();
      setProfile(saved);
      setLoading(false);
    })();
  }, []);

  const notify = (title, message) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const handleSave = async (data) => {
    const saved = await saveProfile(data);
    setProfile(saved);
    const wasEditing = isEditing;
    setIsEditing(false);
    notify(
      'Thành công',
      wasEditing ? 'Đã cập nhật hồ sơ cá nhân.' : 'Đã lưu hồ sơ vào AsyncStorage.'
    );
  };

  const executeDelete = async () => {
    await removeProfile();
    setProfile(null);
    setIsEditing(false);
    notify('Đã xóa', 'Hồ sơ cá nhân đã được xóa khỏi thiết bị.');
  };

  const handleDeleteRequest = () => {
    const title = 'Xác nhận xóa hồ sơ';
    const message =
      'Bạn có chắc chắn muốn xóa hồ sơ cá nhân này không? Hành động không thể hoàn tác.';

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      if (window.confirm(`${title}\n\n${message}`)) {
        executeDelete();
      }
      return;
    }

    Alert.alert(title, message, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: executeDelete },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>ProfileApp</Text>
        <Text style={styles.subtitle}>
          Bài 3 • Bài tập 4 — Lưu trữ hồ sơ với AsyncStorage
        </Text>

        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#1d4ed8" />
            <Text style={styles.loadingText}>Đang đọc hồ sơ đã lưu...</Text>
          </View>
        ) : (
          <>
            <ProfileForm
              initialData={isEditing ? profile : null}
              isEditing={isEditing}
              onSubmit={handleSave}
              onCancelEdit={() => setIsEditing(false)}
            />

            <ProfileCard
              profile={profile}
              onEdit={() => setIsEditing(true)}
              onDelete={handleDeleteRequest}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
    marginBottom: 16,
  },
  loadingBox: {
    paddingVertical: 40,
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    color: '#475569',
    fontSize: 14,
  },
});
