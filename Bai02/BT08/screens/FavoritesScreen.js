import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { DESTINATIONS } from '../data/destinations';
import FavoriteCard from '../components/FavoriteCard';

export default function FavoritesScreen({
  navigation,
  favorites = [],
  destinations = DESTINATIONS,
  onToggleFavorite = () => {},
}) {
  const safeFavorites = Array.isArray(favorites) ? favorites : [];
  const safeDestinations = Array.isArray(destinations) ? destinations : [];
  const favList = safeDestinations.filter((d) => safeFavorites.includes(d.id));

  return (
    <SafeAreaView style={styles.safe}>
      {favList.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Chưa có địa điểm yêu thích</Text>
          <Text style={styles.emptySub}>Nhấn biểu tượng trái tim ở Trang chủ để lưu.</Text>
        </View>
      ) : (
        <FlatList
          data={favList}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingTop: 12 }}
          renderItem={({ item }) => (
            <FavoriteCard
              item={item}
              onPress={() => navigation?.navigate?.('Detail', { destination: item })}
              onRemove={() => onToggleFavorite(item.id)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyTitle: { fontSize: 17, fontWeight: '700', color: '#0f172a' },
  emptySub: { fontSize: 13, color: '#64748b', marginTop: 6, textAlign: 'center' },
});
