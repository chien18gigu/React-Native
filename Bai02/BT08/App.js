import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { DESTINATIONS } from './data/destinations';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import ProfileScreen from './screens/ProfileScreen';
import { AboutScreen, ContactScreen, SettingsScreen } from './screens/DrawerScreens';

const TABS = [
  { key: 'HomeTab', label: 'Trang chủ', icon: 'compass' },
  { key: 'FavoritesTab', label: 'Yêu thích', icon: 'heart' },
  { key: 'ProfileTab', label: 'Cá nhân', icon: 'person' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('HomeTab');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [drawerScreen, setDrawerScreen] = useState(null); // null | 'About' | 'Settings' | 'Contact'
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [favorites, setFavorites] = useState(['1', '4']);

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Adapter tương thích với lời gọi navigation.navigate('Detail', ...) và navigation.getParent()?.openDrawer()
  const navigationAdapter = {
    navigate: (routeName, params) => {
      if (routeName === 'Detail' && params?.destination) {
        setDrawerScreen(null);
        setSelectedDestination(params.destination);
      }
    },
    goBack: () => setSelectedDestination(null),
    getParent: () => ({
      openDrawer: () => setDrawerOpen(true),
    }),
  };

  const openDrawerItem = (screenKey) => {
    setDrawerScreen(screenKey);
    setSelectedDestination(null);
    setDrawerOpen(false);
  };

  const headerTitle = drawerScreen
    ? drawerScreen === 'About'
      ? 'Giới thiệu'
      : drawerScreen === 'Settings'
      ? 'Cài đặt'
      : 'Liên hệ'
    : selectedDestination
    ? 'Chi tiết địa điểm'
    : activeTab === 'HomeTab'
    ? 'Trang chủ'
    : activeTab === 'FavoritesTab'
    ? 'Yêu thích'
    : 'Cá nhân';

  return (
    <SafeAreaView style={styles.safe}>
      {/* Thanh header chung có nút mở Drawer */}
      <View style={styles.topHeader}>
        <Pressable onPress={() => setDrawerOpen(true)} style={styles.iconBtn}>
          <Ionicons name="menu" size={22} color="#0f172a" />
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {headerTitle}
        </Text>
        <View style={styles.iconPlaceholder} />
      </View>

      {/* Nội dung chính (Drawer Screens / Stack Detail / Tab Screens) */}
      <View style={styles.body}>
        {drawerScreen === 'About' && <AboutScreen />}
        {drawerScreen === 'Settings' && <SettingsScreen />}
        {drawerScreen === 'Contact' && <ContactScreen />}

        {!drawerScreen && selectedDestination && (
          <View style={styles.flex1}>
            <Pressable
              style={styles.backBar}
              onPress={() => setSelectedDestination(null)}
            >
              <Ionicons name="arrow-back" size={18} color="#0369a1" />
              <Text style={styles.backText}>Quay lại danh sách</Text>
            </Pressable>
            <DetailScreen
              route={{ params: { destination: selectedDestination } }}
              navigation={navigationAdapter}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          </View>
        )}

        {!drawerScreen && !selectedDestination && activeTab === 'HomeTab' && (
          <HomeScreen
            navigation={navigationAdapter}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {!drawerScreen && !selectedDestination && activeTab === 'FavoritesTab' && (
          <FavoritesScreen
            navigation={navigationAdapter}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {!drawerScreen && !selectedDestination && activeTab === 'ProfileTab' && (
          <ProfileScreen
            navigation={navigationAdapter}
            favorites={favorites}
            destinations={DESTINATIONS}
          />
        )}
      </View>

      {/* Bottom Tab Bar */}
      <View style={styles.tabBar}>
        {TABS.map((tab) => {
          const isFocused = !drawerScreen && activeTab === tab.key;
          const iconName = isFocused ? tab.icon : `${tab.icon}-outline`;
          return (
            <Pressable
              key={tab.key}
              style={styles.tabBtn}
              onPress={() => {
                setDrawerScreen(null);
                setSelectedDestination(null);
                setActiveTab(tab.key);
              }}
            >
              <Ionicons
                name={iconName}
                size={21}
                color={isFocused ? '#0284c7' : '#64748b'}
              />
              <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Drawer giả lập bằng Modal để chạy ổn trên Snack Web */}
      <Modal
        visible={drawerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDrawerOpen(false)}
      >
        <View style={styles.drawerOverlay}>
          <View style={styles.drawerPanel}>
            <Text style={styles.drawerBrand}>TravellingApp</Text>
            <Text style={styles.drawerSub}>Điều hướng mở rộng</Text>

            <Pressable style={styles.drawerItem} onPress={() => openDrawerItem(null)}>
              <Ionicons name="compass-outline" size={20} color="#0284c7" />
              <Text style={styles.drawerItemText}>Khám phá (Trang chính)</Text>
            </Pressable>

            <Pressable style={styles.drawerItem} onPress={() => openDrawerItem('About')}>
              <Ionicons name="information-circle-outline" size={20} color="#334155" />
              <Text style={styles.drawerItemText}>Giới thiệu</Text>
            </Pressable>

            <Pressable style={styles.drawerItem} onPress={() => openDrawerItem('Settings')}>
              <Ionicons name="settings-outline" size={20} color="#334155" />
              <Text style={styles.drawerItemText}>Cài đặt</Text>
            </Pressable>

            <Pressable style={styles.drawerItem} onPress={() => openDrawerItem('Contact')}>
              <Ionicons name="mail-outline" size={20} color="#334155" />
              <Text style={styles.drawerItemText}>Liên hệ</Text>
            </Pressable>
          </View>
          <Pressable style={styles.backdrop} onPress={() => setDrawerOpen(false)} />
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  flex1: { flex: 1 },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f5f9',
  },
  iconPlaceholder: { width: 36 },
  headerTitle: { fontSize: 17, fontWeight: '800', color: '#0f172a' },
  body: { flex: 1 },
  backBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#e0f2fe',
  },
  backText: { color: '#0369a1', fontWeight: '700', fontSize: 14 },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingVertical: 8,
  },
  tabBtn: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabLabel: { fontSize: 12, color: '#64748b', marginTop: 2, fontWeight: '500' },
  tabLabelActive: { color: '#0284c7', fontWeight: '700' },
  drawerOverlay: { flex: 1, flexDirection: 'row' },
  drawerPanel: {
    width: 270,
    backgroundColor: '#ffffff',
    padding: 20,
    paddingTop: 36,
    elevation: 8,
  },
  backdrop: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.4)' },
  drawerBrand: { fontSize: 20, fontWeight: '800', color: '#0f172a' },
  drawerSub: { fontSize: 12, color: '#64748b', marginTop: 2, marginBottom: 20 },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  drawerItemText: { fontSize: 15, fontWeight: '600', color: '#1e293b' },
});
