import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  AppState,
  Clipboard,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import LiveTrackerCard from './components/LiveTrackerCard';
import PermissionBanner from './components/PermissionBanner';
import TripHistoryList from './components/TripHistoryList';
import {
  formatDuration,
  formatTripShareText,
  haversineMeters,
} from './services/geoUtils';
import { loadTrips, saveTrips } from './storage/tripStorage';

let Location = null;
try {
  // eslint-disable-next-line global-require
  Location = require('expo-location');
} catch (e) {
  Location = null;
}

function formatTime(ms) {
  return new Date(ms).toLocaleTimeString('vi-VN', { hour12: false });
}

export default function App() {
  const [permissionStatus, setPermissionStatus] = useState('undetermined');
  const [appState, setAppState] = useState(AppState.currentState || 'active');
  const [isTracking, setIsTracking] = useState(false);
  const [currentPoint, setCurrentPoint] = useState(null);
  const [distanceMeters, setDistanceMeters] = useState(0);
  const [pointsCount, setPointsCount] = useState(0);
  const [trips, setTrips] = useState([]);
  const [statusNote, setStatusNote] = useState('');

  const watchSubRef = useRef(null);
  const webWatchIdRef = useRef(null);
  const lastCoordRef = useRef(null);
  const totalDistanceRef = useRef(0);
  const pointsCountRef = useRef(0);
  const startTimeRef = useRef(null);
  const isTrackingRef = useRef(false);

  const notify = (title, message) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const stopWatching = () => {
    if (watchSubRef.current && typeof watchSubRef.current.remove === 'function') {
      watchSubRef.current.remove();
      watchSubRef.current = null;
    }
    if (
      Platform.OS === 'web' &&
      webWatchIdRef.current !== null &&
      typeof navigator !== 'undefined' &&
      navigator.geolocation
    ) {
      navigator.geolocation.clearWatch(webWatchIdRef.current);
      webWatchIdRef.current = null;
    }
  };

  const requestLocationPermission = async () => {
    if (Location && typeof Location.requestForegroundPermissionsAsync === 'function') {
      const res = await Location.requestForegroundPermissionsAsync();
      if (res.status === 'granted') {
        setPermissionStatus('granted');
        return true;
      }
      setPermissionStatus(res.canAskAgain === false ? 'denied_forever' : 'denied');
      notify(
        'Quyền vị trí bị từ chối',
        'Không thể ghi nhận GPS khi chưa được cấp quyền truy cập vị trí.'
      );
      return false;
    }

    if (
      Platform.OS === 'web' &&
      typeof navigator !== 'undefined' &&
      navigator.geolocation
    ) {
      return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            setPermissionStatus('granted');
            handleNewPosition({
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
              accuracy: pos.coords.accuracy,
              timestamp: pos.timestamp || Date.now(),
            });
            resolve(true);
          },
          (err) => {
            setPermissionStatus(err.code === 1 ? 'denied' : 'denied_forever');
            notify(
              'Quyền vị trí bị từ chối',
              'Trình duyệt hoặc thiết bị đã từ chối quyền truy cập vị trí.'
            );
            resolve(false);
          },
          { enableHighAccuracy: true }
        );
      });
    }

    setPermissionStatus('denied');
    notify('Không hỗ trợ', 'Thiết bị hiện tại không hỗ trợ API định vị.');
    return false;
  };

  const handleNewPosition = (coord) => {
    const now = coord.timestamp || Date.now();
    const point = {
      latitude: coord.latitude,
      longitude: coord.longitude,
      accuracy: coord.accuracy,
      timestamp: now,
      timestampText: formatTime(now),
    };

    if (lastCoordRef.current) {
      const seg = haversineMeters(
        lastCoordRef.current.latitude,
        lastCoordRef.current.longitude,
        point.latitude,
        point.longitude
      );
      if (seg >= 1) {
        totalDistanceRef.current += seg;
        setDistanceMeters(totalDistanceRef.current);
      }
    }

    lastCoordRef.current = point;
    pointsCountRef.current += 1;
    setPointsCount(pointsCountRef.current);
    setCurrentPoint(point);
  };

  useEffect(() => {
    (async () => {
      const saved = await loadTrips();
      setTrips(saved);
      await requestLocationPermission();
    })();

    const sub = AppState.addEventListener('change', (nextState) => {
      setAppState(nextState);
      if (nextState === 'background' || nextState === 'inactive') {
        if (isTrackingRef.current) {
          stopWatching();
          setStatusNote('Ứng dụng ở nền — đã tạm dừng watch vị trí để tiết kiệm pin.');
        }
      } else if (nextState === 'active' && isTrackingRef.current) {
        startWatching();
        setStatusNote('Đã quay lại foreground — tiếp tục theo dõi GPS.');
      }
    });

    return () => {
      sub.remove();
      stopWatching();
    };
  }, []);

  const startWatching = async () => {
    stopWatching();

    if (Location && typeof Location.watchPositionAsync === 'function') {
      watchSubRef.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 2000,
          distanceInterval: 2,
        },
        (loc) => {
          handleNewPosition({
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            accuracy: loc.coords.accuracy,
            timestamp: loc.timestamp || Date.now(),
          });
        }
      );
      return;
    }

    if (
      Platform.OS === 'web' &&
      typeof navigator !== 'undefined' &&
      navigator.geolocation
    ) {
      webWatchIdRef.current = navigator.geolocation.watchPosition(
        (pos) => {
          handleNewPosition({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
            timestamp: pos.timestamp || Date.now(),
          });
        },
        () => {},
        { enableHighAccuracy: true, maximumAge: 2000 }
      );
    }
  };

  const handleStartTrip = async () => {
    const ok =
      permissionStatus === 'granted' || (await requestLocationPermission());
    if (!ok) return;

    lastCoordRef.current = null;
    totalDistanceRef.current = 0;
    pointsCountRef.current = 0;
    startTimeRef.current = Date.now();
    isTrackingRef.current = true;

    setDistanceMeters(0);
    setPointsCount(0);
    setIsTracking(true);
    setStatusNote('Đang theo dõi vị trí khi ứng dụng hoạt động.');

    await startWatching();
  };

  const handleStopTrip = async () => {
    stopWatching();
    isTrackingRef.current = false;
    setIsTracking(false);

    const endMs = Date.now();
    const startMs = startTimeRef.current || endMs;

    const newTrip = {
      id: `${endMs}`,
      title: `Hành trình #${trips.length + 1}`,
      startTimeText: formatTime(startMs),
      endTimeText: formatTime(endMs),
      durationText: formatDuration(startMs, endMs),
      distanceMeters: totalDistanceRef.current,
      pointsCount: pointsCountRef.current,
      lastPoint: lastCoordRef.current,
    };

    const nextTrips = [newTrip, ...trips];
    setTrips(nextTrips);
    await saveTrips(nextTrips);
    setStatusNote('Đã lưu hành trình vào lịch sử trên thiết bị.');
  };

  const handleShareTrip = async (trip) => {
    const text = formatTripShareText(trip);
    try {
      if (
        Platform.OS === 'web' &&
        typeof navigator !== 'undefined' &&
        navigator.clipboard?.writeText
      ) {
        await navigator.clipboard.writeText(text);
      } else {
        Clipboard.setString(text);
      }
      notify('Đã sao chép', 'Thông tin hành trình đã được sao chép vào Clipboard.');
    } catch {
      Clipboard.setString(text);
      notify('Đã sao chép', 'Thông tin hành trình đã được sao chép.');
    }
  };

  const performDeleteTrip = async (id) => {
    const nextTrips = trips.filter((t) => t.id !== id);
    setTrips(nextTrips);
    await saveTrips(nextTrips);
  };

  const handleDeleteTrip = (trip) => {
    const title = 'Xác nhận xóa';
    const message = `Xóa "${trip.title}" khỏi lịch sử?`;
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      if (window.confirm(`${title}\n\n${message}`)) {
        performDeleteTrip(trip.id);
      }
      return;
    }
    Alert.alert(title, message, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => performDeleteTrip(trip.id),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>GPSApp</Text>
        <Text style={styles.subtitle}>
          Bài 3 • Bài tập 7 — Nhật ký hành trình GPS
        </Text>

        <PermissionBanner
          status={permissionStatus}
          onRequestAgain={requestLocationPermission}
        />

        {statusNote ? (
          <View style={styles.noteBox}>
            <Text style={styles.noteText}>{statusNote}</Text>
          </View>
        ) : null}

        <LiveTrackerCard
          isTracking={isTracking}
          currentPoint={currentPoint}
          distanceMeters={distanceMeters}
          pointsCount={pointsCount}
          appState={appState}
          onStart={handleStartTrip}
          onStop={handleStopTrip}
        />

        <TripHistoryList
          trips={trips}
          onShare={handleShareTrip}
          onDelete={handleDeleteTrip}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  container: {
    padding: 16,
    paddingBottom: 36,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
    marginBottom: 14,
  },
  noteBox: {
    backgroundColor: '#e0f2fe',
    borderColor: '#7dd3fc',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  noteText: {
    color: '#0c4a6e',
    fontSize: 12,
    fontWeight: '600',
  },
});
