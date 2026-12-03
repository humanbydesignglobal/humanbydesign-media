// Talks to the account server on humanbydesign.global (site/netlify/functions/account.js).
// The session token is kept in the phone's secure storage (Keychain); on the web, in local storage.
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const askUrl = ((Constants.expoConfig?.extra as { askUrl?: string } | undefined)?.askUrl) || 'https://humanbydesign.global/.netlify/functions/ask';
export const ACCOUNT_URL = askUrl.replace(/\/ask$/, '/account');
const TOKEN_KEY = 'hbd.session';

export interface ServerUser {
  uid: string;
  email: string;
  name: string;
  method: string;
  newsletter: boolean;
  lang: 'en' | 'ar';
  profile: Record<string, unknown> | null;
  createdAt: string;
}
export interface Session { token: string; user: ServerUser }

export async function loadToken(): Promise<string | null> {
  try {
    if (Platform.OS === 'web') return await AsyncStorage.getItem(TOKEN_KEY);
    return await SecureStore.getItemAsync(TOKEN_KEY);
  } catch {
    return null;
  }
}
export async function storeToken(token: string | null) {
  try {
    if (Platform.OS === 'web') {
      if (token) await AsyncStorage.setItem(TOKEN_KEY, token); else await AsyncStorage.removeItem(TOKEN_KEY);
      return;
    }
    if (token) await SecureStore.setItemAsync(TOKEN_KEY, token); else await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch {
    // ignore: worst case they sign in again
  }
}

export class AccountError extends Error {
  constructor(public code: string, public status: number) { super(code); }
}

export async function call<T = Record<string, unknown>>(action: string, body: Record<string, unknown> = {}, token?: string | null): Promise<T> {
  let r: Response;
  try {
    r = await fetch(ACCOUNT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ action, ...body }),
    });
  } catch {
    throw new AccountError('offline', 0);
  }
  let j: Record<string, unknown> = {};
  try { j = await r.json(); } catch { /* empty */ }
  if (!r.ok) throw new AccountError(String(j.error || 'server'), r.status);
  return j as T;
}
