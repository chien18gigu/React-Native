import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import ProductCard from './components/ProductCard';

const PRODUCTS = [
  {
    id: '1',
    name: 'Bàn phím cơ Keychron K2',
    price: '1.890.000đ',
    category: 'Thiết bị',
    description: 'Layout 75%, kết nối không dây Bluetooth/USB-C, gõ êm cho lập trình.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
  },
  {
    id: '2',
    name: 'Chuột công thái học Logitech',
    price: '1.150.000đ',
    category: 'Thiết bị',
    description: 'Giảm mỏi cổ tay khi làm việc nhiều giờ, cảm biến mượt.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
  },
  {
    id: '3',
    name: 'Tai nghe chống ồn Sony',
    price: '4.590.000đ',
    category: 'Âm thanh',
    description: 'Chống ồn chủ động, pin bền, phù hợp học tập và di chuyển.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: '4',
    name: 'Màn hình di động 15.6 inch',
    price: '2.990.000đ',
    category: 'Màn hình',
    description: 'Mỏng nhẹ, cắm 1 dây USB-C là chạy, tiện mang theo kiểm thử UI.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
  },
  {
    id: '5',
    name: 'Đèn kẹp màn hình chống chói',
    price: '690.000đ',
    category: 'Phụ kiện',
    description: 'Chiếu sáng bàn phím không lóa màn hình, điều chỉnh 3 mức sáng.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
  {
    id: '6',
    name: 'Giá đỡ laptop nhôm',
    price: '420.000đ',
    category: 'Phụ kiện',
    description: 'Tản nhiệt tốt, nâng tầm nhìn chuẩn công thái học.',
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400',
  },
];

export default function App() {
  const [selectedId, setSelectedId] = useState(null);

  const handleSelectProduct = (item) => {
    setSelectedId(item.id);
    Alert.alert(item.name, `Giá: ${item.price}\n${item.description}`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>ProductApp</Text>
        <Text style={styles.subtitle}>Danh sách thiết bị công nghệ ({PRODUCTS.length} sản phẩm)</Text>
      </View>

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ProductCard item={item} onPress={handleSelectProduct} />
        )}
      />

      {selectedId && (
        <View style={styles.footerBar}>
          <Text style={styles.footerText}>Đã chọn sản phẩm ID: #{selectedId}</Text>
        </View>
      )}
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
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  title: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#cbd5e1',
    fontSize: 13,
    marginTop: 4,
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  footerBar: {
    backgroundColor: '#dbeafe',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#93c5fd',
  },
  footerText: {
    color: '#1e3a8a',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
});
