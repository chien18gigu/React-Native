import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatDistance } from '../services/geoUtils';

export default function TripHistoryList({ trips, onShare, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Lịch sử hành trình ({trips.length})</Text>

      {trips.length === 0 ? (
        <Text style={styles.empty}>Chưa có hành trình nào được lưu.</Text>
      ) : (
        trips.map((trip) => (
          <View key={trip.id} style={styles.item}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>{trip.title}</Text>
              <Text style={styles.distance}>
                {formatDistance(trip.distanceMeters)}
              </Text>
            </View>
            <Text style={styles.meta}>
              {trip.startTimeText} → {trip.endTimeText} ({trip.durationText})
            </Text>
            <Text style={styles.meta}>Số điểm: {trip.pointsCount}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.shareBtn}
                onPress={() => onShare(trip)}
              >
                <Text style={styles.shareText}>Sao chép chia sẻ</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => onDelete(trip)}
              >
                <Text style={styles.deleteText}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 10,
  },
  empty: {
    fontSize: 13,
    color: '#64748b',
  },
  item: {
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingVertical: 12,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  distance: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1d4ed8',
  },
  meta: {
    fontSize: 12,
    color: '#475569',
    marginTop: 3,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  shareBtn: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#93c5fd',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  shareText: {
    color: '#1d4ed8',
    fontWeight: '700',
    fontSize: 12,
  },
  deleteBtn: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fca5a5',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  deleteText: {
    color: '#dc2626',
    fontWeight: '700',
    fontSize: 12,
  },
});
