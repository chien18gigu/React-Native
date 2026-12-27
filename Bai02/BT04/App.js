import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ITEMS } from './data/items';
import HomeScreen from './screens/HomeScreen';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import ProfileScreen from './screens/ProfileScreen';

const TABS = [
  { key: 'home', label: 'Trang chủ', icon: '🏠' },
  { key: 'list', label: 'Danh sách', icon: '📋' },
  { key: 'profile', label: 'Cá nhân', icon: '👤' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedItem, setSelectedItem] = useState(null);

  const handleSelectItem = (item) => {
    setSelectedItem(item);
  };

  const handleBackFromDetail = () => {
    setSelectedItem(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {activeTab === 'home' && 'Trang chủ'}
          {activeTab === 'list' && (selectedItem ? 'Chi tiết mục' : 'Danh sách')}
          {activeTab === 'profile' && 'Cá nhân'}
        </Text>
      </View>

      <View style={styles.body}>
        {activeTab === 'home' && (
          <HomeScreen
            onOpenList={() => {
              setSelectedItem(null);
              setActiveTab('list');
            }}
          />
        )}

        {activeTab === 'list' &&
          (selectedItem ? (
            <DetailScreen item={selectedItem} onBack={handleBackFromDetail} />
          ) : (
            <ListScreen items={ITEMS} onSelectItem={handleSelectItem} />
          ))}

        {activeTab === 'profile' && <ProfileScreen />}
      </View>

      <View style={styles.tabBar}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabItem}
              onPress={() => {
                setActiveTab(tab.key);
                if (tab.key !== 'list') setSelectedItem(null);
              }}
            >
              <Text style={styles.tabIcon}>{tab.icon}</Text>
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f1f5f9' },
  header: {
    backgroundColor: '#1d4ed8',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerTitle: { color: '#ffffff', fontSize: 18, fontWeight: '800' },
  body: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingVertical: 8,
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabIcon: { fontSize: 18 },
  tabLabel: { fontSize: 12, color: '#64748b', marginTop: 2, fontWeight: '500' },
  tabLabelActive: { color: '#1d4ed8', fontWeight: '700' },
});
