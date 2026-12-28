// screens/HomeScreen.js
import React, { useMemo, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet } from 'react-native';
import { CATEGORIES, DESTINATIONS } from '../data/destinations';
import TravelHeader from '../components/TravelHeader';
import CategoryList from '../components/CategoryList';
import DestinationCard from '../components/DestinationCard';

export default function HomeScreen({ navigation, favorites, onToggleFavorite }) {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const filteredData = useMemo(() => {
    if (selectedCategory === 'Tất cả') return DESTINATIONS;
    return DESTINATIONS.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <TravelHeader
              onOpenDrawer={() => navigation.getParent()?.openDrawer()}
              onExploreFeatured={() =>
                navigation.navigate('Detail', { destination: DESTINATIONS[0] })
              }
            />
            <CategoryList
              categories={CATEGORIES}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </>
        }
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            isFavorite={favorites.includes(item.id)}
            onPress={() => navigation.navigate('Detail', { destination: item })}
            onToggleFavorite={() => onToggleFavorite(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#f8fafc' } });
