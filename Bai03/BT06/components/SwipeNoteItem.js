import React, { useRef } from 'react';
import {
  Animated,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const SWIPE_THRESHOLD = 85;

export default function SwipeNoteItem({
  note,
  onEdit,
  onDelete,
  onToggleImportant,
  onCopy,
}) {
  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 12 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
      onPanResponderMove: (_, gesture) => {
        translateX.setValue(gesture.dx);
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx <= -SWIPE_THRESHOLD) {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: false,
          }).start(() => onDelete(note));
        } else if (gesture.dx >= SWIPE_THRESHOLD) {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: false,
          }).start(() => onToggleImportant(note.id));
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: false,
          }).start();
        }
      },
      onPanResponderTerminate: () => {
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: false,
        }).start();
      },
    })
  ).current;

  return (
    <View style={styles.wrapper}>
      <View style={styles.underlay}>
        <Text style={styles.underlayLeft}>★ Quan trọng</Text>
        <Text style={styles.underlayRight}>Xóa 🗑</Text>
      </View>

      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          note.important && styles.importantCard,
          { transform: [{ translateX }] },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {note.important ? '★ ' : ''}
            {note.title}
          </Text>
          <Text style={styles.badge}>{note.category}</Text>
        </View>

        {note.content ? (
          <Text style={styles.content}>{note.content}</Text>
        ) : null}

        <View style={styles.footer}>
          <Text style={styles.time}>{note.updatedAt}</Text>
          <View style={styles.btns}>
            <TouchableOpacity onPress={() => onCopy(note)}>
              <Text style={styles.actionLink}>Sao chép</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onEdit(note)}>
              <Text style={styles.actionLink}>Sửa</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onDelete(note)}>
              <Text style={styles.deleteLink}>Xóa</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
  },
  underlay: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#e2e8f0',
  },
  underlayLeft: {
    color: '#b45309',
    fontWeight: '800',
    fontSize: 13,
  },
  underlayRight: {
    color: '#dc2626',
    fontWeight: '800',
    fontSize: 13,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  importantCard: {
    borderColor: '#f59e0b',
    backgroundColor: '#fffbeb',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  badge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1d4ed8',
    backgroundColor: '#eff6ff',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  content: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 19,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  time: {
    fontSize: 11,
    color: '#64748b',
  },
  btns: {
    flexDirection: 'row',
    gap: 12,
  },
  actionLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  deleteLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#dc2626',
  },
});
