import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import ProductCard from './components/ProductCard';
import { PRODUCTS } from './data/products';

export default function App() {
  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;
  const orientationLabel = isLandscape ? 'Chế độ ngang (Landscape)' : 'Chế độ dọc (Portrait)';

  // < 600: 1 cột | 600 - 959: 2 cột | >= 960: 3 cột
  const numColumns = width >= 960 ? 3 : width >= 600 ? 2 : 1;

  const horizontalPadding = 16;
  const gap = 12;
  const cardWidth =
    (width - horizontalPadding * 2 - gap * (numColumns - 1)) / numColumns;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>ScreenApp — Nhận diện màn hình</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoBadge}>
            Rộng: {Math.round(width)}px × Cao: {Math.round(height)}px
          </Text>
          <Text style={styles.infoBadge}>{orientationLabel}</Text>
          <Text style={styles.infoBadge}>Lưới: {numColumns} cột</Text>
        </View>
      </View>

      <FlatList
        key={numColumns}
        data={PRODUCTS}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={
          numColumns > 1 ? { gap, marginBottom: gap } : undefined
        }
        renderItem={({ item }) => (
          <View style={numColumns === 1 ? { marginBottom: gap } : undefined}>
            <ProductCard item={item} cardWidth={cardWidth} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  header: {
    backgroundColor: '#0f172a',
    padding: 16,
    gap: 10,
  },
  title: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  infoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  infoBadge: {
    color: '#e2e8f0',
    backgroundColor: '#1e293b',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    fontSize: 13,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
    paddingBottom: 28,
  },
});
