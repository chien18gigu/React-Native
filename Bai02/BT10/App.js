import React, { useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './store/store';
import {
  addToCart,
  clearCart,
  decrementQty,
  incrementQty,
  removeFromCart,
  selectCartItems,
  selectTotalPrice,
  selectTotalQuantity,
} from './store/cartSlice';
import { PRODUCTS, formatVND } from './data/productsData';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartItem from './components/CartItem';
import CartBadge from './components/CartBadge';
import CartSummary from './components/CartSummary';

function ShoppingContent() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectTotalQuantity);
  const totalPrice = useSelector(selectTotalPrice);

  const [screen, setScreen] = useState('products'); // 'products' | 'detail' | 'cart' | 'checkout'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 1600);
  };

  const handleAdd = (product) => {
    dispatch(addToCart(product));
    showToast(`Đã thêm "${product.name}" vào giỏ`);
  };

  const handleCheckout = () => {
    setLastOrder({
      code: `ORD-${Date.now().toString().slice(-6)}`,
      quantity: totalQuantity,
      total: totalPrice,
    });
    dispatch(clearCart());
    setScreen('checkout');
  };

  const selectedQty =
    cartItems.find((i) => i.id === selectedProduct?.id)?.quantity || 0;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setScreen('products')}>
          <Text style={styles.brand}>ShoppingApp</Text>
          <Text style={styles.subBrand}>Redux Cart • {PRODUCTS.length} SP</Text>
        </TouchableOpacity>
        <CartBadge onPress={() => setScreen('cart')} />
      </View>

      {toast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}

      {screen === 'products' && (
        <FlatList
          data={PRODUCTS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onSelect={(prod) => {
                setSelectedProduct(prod);
                setScreen('detail');
              }}
              onAddToCart={handleAdd}
            />
          )}
        />
      )}

      {screen === 'detail' && (
        <ProductDetail
          product={selectedProduct}
          quantityInCart={selectedQty}
          onAdd={handleAdd}
          onBack={() => setScreen('products')}
          onOpenCart={() => setScreen('cart')}
        />
      )}

      {screen === 'cart' && (
        <View style={styles.cartScreen}>
          <View style={styles.cartTop}>
            <TouchableOpacity onPress={() => setScreen('products')}>
              <Text style={styles.backLink}>← Tiếp tục mua sắm</Text>
            </TouchableOpacity>
            <Text style={styles.cartTitle}>Giỏ hàng</Text>
          </View>

          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={
              <Text style={styles.empty}>Giỏ hàng đang trống.</Text>
            }
            renderItem={({ item }) => (
              <CartItem
                item={item}
                onIncrement={(id) => dispatch(incrementQty(id))}
                onDecrement={(id) => dispatch(decrementQty(id))}
                onRemove={(id) => dispatch(removeFromCart(id))}
              />
            )}
          />

          <CartSummary
            totalQuantity={totalQuantity}
            totalPrice={totalPrice}
            onCheckout={handleCheckout}
          />
        </View>
      )}

      {screen === 'checkout' && lastOrder && (
        <View style={styles.successBox}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successTitle}>Đặt hàng thành công!</Text>
          <Text style={styles.successMeta}>Mã đơn: {lastOrder.code}</Text>
          <Text style={styles.successMeta}>
            Số lượng: {lastOrder.quantity} sản phẩm
          </Text>
          <Text style={styles.successMeta}>
            Tổng thanh toán: {formatVND(lastOrder.total)}
          </Text>
          <TouchableOpacity
            style={styles.backHomeBtn}
            onPress={() => setScreen('products')}
          >
            <Text style={styles.backHomeText}>Quay về danh sách sản phẩm</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ShoppingContent />
    </Provider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f1f5f9' },
  header: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { color: '#ffffff', fontSize: 20, fontWeight: '800' },
  subBrand: { color: '#94a3b8', fontSize: 12 },
  toast: {
    backgroundColor: '#1e293b',
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  toastText: { color: '#f8fafc', fontSize: 13, textAlign: 'center' },
  list: { padding: 16, paddingBottom: 28 },
  cartScreen: { flex: 1, padding: 16 },
  cartTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  backLink: { color: '#1d4ed8', fontWeight: '700', fontSize: 14 },
  cartTitle: { fontSize: 18, fontWeight: '800', color: '#0f172a' },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 40, fontSize: 14 },
  successBox: {
    margin: 20,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  successIcon: { fontSize: 48, marginBottom: 8 },
  successTitle: { fontSize: 22, fontWeight: '800', color: '#15803d' },
  successMeta: { fontSize: 15, color: '#334155', marginTop: 6 },
  backHomeBtn: {
    marginTop: 20,
    backgroundColor: '#0f172a',
    paddingHorizontal: 20,
    paddingVertical: 13,
    borderRadius: 12,
  },
  backHomeText: { color: '#ffffff', fontWeight: '700' },
});
