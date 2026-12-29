import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatDistance } from '../services/geoUtils';

export default function LiveTrackerCard({
  isTracking,
  currentPoint,
  distanceMeters,
  pointsCount,
  appState,
  onStart,
  onStop,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.title}>Theo dõi trực tiếp</Text>
        <View
          style={[
            styles.pill,
            { backgroundColor: isTracking ? '#dcfce7' : '#e2e8f0' },
          ]}
        >
          <Text
            style={[
              styles.pillText,
              { color: isTracking ? '#15803d' : '#334155' },
            ]}
          >
            {isTracking ? 'Đang ghi' : 'Chờ'} • {appState}
          </Text>
        </View>
      </View>

      <View style={styles.metricRow}>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Quãng đường</Text>
          <Text style={styles.metricValue}>{formatDistance(distanceMeters)}</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Số điểm GPS</Text>
          <Text style={styles.metricValue}>{pointsCount}</Text>
        </View>
      </View>

      {currentPoint ? (
        <View style={styles.coordBox}>
          <Text style={styles.coordText}>
            Vĩ độ (Lat): {currentPoint.latitude.toFixed(6)}
          </Text>
          <Text style={styles.coordText}>
            Kinh độ (Lng): {currentPoint.longitude.toFixed(6)}
          </Text>
          <Text style={styles.coordText}>
            Độ chính xác: ±{Math.round(currentPoint.accuracy || 0)} m
          </Text>
          <Text style={styles.coordText}>
            Thời gian ghi nhận: {currentPoint.timestampText}
          </Text>
        </View>
      ) : (
        <Text style={styles.emptyCoord}>
          Chưa có tọa độ. Nhấn "Bắt đầu hành trình" để lấy vị trí.
        </Text>
      )}

      {!isTracking ? (
        <TouchableOpacity style={styles.startBtn} onPress={onStart}>
          <Text style={styles.btnText}>Bắt đầu hành trình</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.stopBtn} onPress={onStop}>
          <Text style={styles.btnText}>Kết thúc & Lưu hành trình</Text>
        </TouchableOpacity>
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
    marginBottom: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  metricRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  metricBox: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
  },
  metricLabel: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 2,
  },
  coordBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    gap: 3,
  },
  coordText: {
    fontSize: 13,
    color: '#1e3a8a',
    fontWeight: '600',
  },
  emptyCoord: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 12,
  },
  startBtn: {
    backgroundColor: '#16a34a',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  stopBtn: {
    backgroundColor: '#dc2626',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 15,
  },
});
