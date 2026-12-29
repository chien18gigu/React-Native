import AsyncStorage from '@react-native-async-storage/async-storage';

const TRIPS_KEY = '@gps_app_trip_history_v1';
let memoryTrips = [];

export async function loadTrips() {
  try {
    const raw = await AsyncStorage.getItem(TRIPS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.warn('loadTrips fallback:', err);
    return memoryTrips;
  }
}

export async function saveTrips(trips) {
  memoryTrips = trips;
  try {
    await AsyncStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
  } catch (err) {
    console.warn('saveTrips fallback:', err);
  }
}
