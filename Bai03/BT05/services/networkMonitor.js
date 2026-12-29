import { Platform } from 'react-native';

let NetInfoModule = null;
try {
  // Dùng NetInfo nếu môi trường Expo Go / Snack có sẵn
  // eslint-disable-next-line global-require
  NetInfoModule = require('@react-native-community/netinfo').default;
} catch (e) {
  NetInfoModule = null;
}

export function normalizeNetworkState(state) {
  const isConnected = Boolean(state?.isConnected);
  const rawType = state?.type || 'unknown';
  let connectionType = rawType;

  if (!isConnected || rawType === 'none') {
    connectionType = 'none';
  } else if (rawType === 'wifi') {
    connectionType = 'Wi-Fi';
  } else if (rawType === 'cellular') {
    const gen = state?.details?.cellularGeneration;
    connectionType = gen ? `Di động (${gen.toUpperCase()})` : 'Di động';
  } else if (rawType === 'ethernet') {
    connectionType = 'Ethernet';
  }

  return { isConnected, connectionType };
}

export function subscribeNetworkState(onChange) {
  if (NetInfoModule && typeof NetInfoModule.addEventListener === 'function') {
    NetInfoModule.fetch().then((state) => {
      onChange(normalizeNetworkState(state));
    });
    const unsubscribe = NetInfoModule.addEventListener((state) => {
      onChange(normalizeNetworkState(state));
    });
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }

  // Fallback cho môi trường Web không có native NetInfo
  const readWebState = () => {
    const online =
      typeof navigator !== 'undefined' ? Boolean(navigator.onLine) : true;
    const conn =
      typeof navigator !== 'undefined' ? navigator.connection : undefined;
    const effectiveType = conn?.effectiveType;
    return {
      isConnected: online,
      connectionType: online
        ? effectiveType
          ? `Web (${effectiveType.toUpperCase()})`
          : 'Web / Wi-Fi'
        : 'none',
    };
  };

  onChange(readWebState());

  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const handleOnline = () => onChange(readWebState());
    const handleOffline = () => onChange(readWebState());
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }

  return () => {};
}
