import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const MENU_ITEMS = [
  { key: 'home', label: 'Trang chủ', icon: '🏠' },
  { key: 'courses', label: 'Khóa học', icon: '📚' },
  { key: 'progress', label: 'Tiến độ', icon: '📊' },
  { key: 'profile', label: 'Hồ sơ', icon: '👤' },
];

export default function BottomMenu({ activeTab, onSelectTab }) {
  return (
    <View style={styles.container}>
      {MENU_ITEMS.map((item) => {
        const isActive = activeTab === item.key;
        return (
          <TouchableOpacity
            key={item.key}
            style={styles.item}
            onPress={() => onSelectTab(item.key)}
          >
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={[styles.label, isActive && styles.activeLabel]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 18,
  },
  label: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
    fontWeight: '500',
  },
  activeLabel: {
    color: '#1d4ed8',
    fontWeight: '700',
  },
});
