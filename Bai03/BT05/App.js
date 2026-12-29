import React, { useEffect, useRef, useState } from 'react';
import {
  AppState,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import EventHistoryList from './components/EventHistoryList';
import StatusSummary from './components/StatusSummary';
import TransitionTimes from './components/TransitionTimes';
import { subscribeNetworkState } from './services/networkMonitor';

const MAX_HISTORY = 5;

function formatNow() {
  return new Date().toLocaleTimeString('vi-VN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function App() {
  const [appState, setAppState] = useState(AppState.currentState || 'active');
  const [network, setNetwork] = useState({
    isConnected: true,
    connectionType: 'unknown',
  });
  const [lastBackgroundAt, setLastBackgroundAt] = useState(null);
  const [lastForegroundAt, setLastForegroundAt] = useState(null);
  const [events, setEvents] = useState([]);

  const prevAppStateRef = useRef(AppState.currentState || 'active');
  const prevNetRef = useRef(null);

  const pushEvent = (category, description) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      category,
      description,
      time: formatNow(),
    };
    setEvents((prev) => [entry, ...prev].slice(0, MAX_HISTORY));
  };

  useEffect(() => {
    // 1. Theo dõi vòng đời ứng dụng (AppState)
    const appStateSubscription = AppState.addEventListener(
      'change',
      (nextState) => {
        const prevState = prevAppStateRef.current;
        const now = formatNow();

        setAppState(nextState);

        if (
          (nextState === 'background' || nextState === 'inactive') &&
          prevState === 'active'
        ) {
          setLastBackgroundAt(now);
          pushEvent('AppState', `Chuyển sang ${nextState}`);
        } else if (nextState === 'active' && prevState !== 'active') {
          setLastForegroundAt(now);
          pushEvent('AppState', `Quay lại foreground (${nextState})`);
        } else {
          pushEvent('AppState', `${prevState} → ${nextState}`);
        }

        prevAppStateRef.current = nextState;
      }
    );

    // 2. Theo dõi kết nối mạng tự động
    const unsubscribeNet = subscribeNetworkState((nextNet) => {
      setNetwork(nextNet);
      const prevNet = prevNetRef.current;
      if (
        prevNet &&
        (prevNet.isConnected !== nextNet.isConnected ||
          prevNet.connectionType !== nextNet.connectionType)
      ) {
        pushEvent(
          'Network',
          nextNet.isConnected
            ? `Có kết nối (${nextNet.connectionType})`
            : 'Mất kết nối mạng'
        );
      }
      prevNetRef.current = nextNet;
    });

    // 3. Hủy toàn bộ listener khi Component bị unmount
    return () => {
      appStateSubscription.remove();
      unsubscribeNet();
    };
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>DeviceStateApp</Text>
        <Text style={styles.subtitle}>
          Bài 3 • Bài tập 5 — Giám sát AppState & Mạng
        </Text>

        <StatusSummary appState={appState} network={network} />
        <TransitionTimes
          lastBackgroundAt={lastBackgroundAt}
          lastForegroundAt={lastForegroundAt}
        />
        <EventHistoryList events={events} />

        <View style={styles.footerNote}>
          <Text style={styles.footerText}>
            Listener được đăng ký trong useEffect và tự hủy khi unmount.
          </Text>
        </View>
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
    paddingBottom: 32,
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
    marginBottom: 16,
  },
  footerNote: {
    marginTop: 14,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
  },
  footerText: {
    fontSize: 12,
    color: '#334155',
    textAlign: 'center',
  },
});
