import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { DESTINATIONS } from '../data/destinations';
import ProfileInfo from '../components/ProfileInfo';

export default function ProfileScreen({ favorites = [], destinations = DESTINATIONS }) {
  const safeFavorites = Array.isArray(favorites) ? favorites : [];
  const safeDestinations = Array.isArray(destinations) ? destinations : [];

  return (
    <SafeAreaView style={styles.safe}>
      <ProfileInfo
        name="A Chiến"
        role="Sinh viên • Đam mê du lịch"
        email="achien.student@example.edu.vn"
        visitedCount={safeDestinations.length}
        favoriteCount={safeFavorites.length}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#f8fafc' } });
