// Ask happy users for an App Store rating (Apple's own rating sheet).
// Ratings move the app up in App Store search. We ask only after someone has
// come back to their chart on 3 different days, never more than once every
// 120 days (Apple also caps the sheet at 3 times a year).
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as StoreReview from 'expo-store-review';
import { Platform } from 'react-native';

const KEY = 'hbd.review.v1';
type State = { days: string[]; askedAt?: number };

export async function noteChartVisit() {
  if (Platform.OS === 'web') return;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const s: State = raw ? JSON.parse(raw) : { days: [] };
    const today = new Date().toISOString().slice(0, 10);
    if (!s.days.includes(today)) s.days = [...s.days, today].slice(-10);
    const due = s.days.length >= 3 && (!s.askedAt || Date.now() - s.askedAt > 120 * 864e5);
    if (due && (await StoreReview.isAvailableAsync())) {
      s.askedAt = Date.now();
      await AsyncStorage.setItem(KEY, JSON.stringify(s));
      setTimeout(() => { StoreReview.requestReview().catch(() => {}); }, 2500);
      return;
    }
    await AsyncStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}
