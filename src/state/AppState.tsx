// App state: language, your profile and your people. Stored on the phone for
// now (private, free, works offline). The Profile shape is what a future
// account/sync backend will store, so nothing needs reshaping later.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { chart, localToUtc, parseBirth, type Chart } from '../engine/hd';
import { STRINGS, type Lang, type Strings } from '../i18n/strings';
import { access, NO_ENTITLEMENTS, PRODUCTS, type Entitlements, type ProductKey } from '../billing/plans';
import { buy, initStore, linkAccount, restore, unlinkAccount, type BuyResult } from '../billing/store';
import { call, loadToken, storeToken, type ServerUser, type Session } from '../account/api';
import { scheduleMornings } from '../notify/morning';
import EN from '../content/en.json';
import AR from '../content/ar.json';

export interface Place { name: string; country?: string; admin1?: string; latitude: number; longitude: number; timezone: string }
export interface Profile {
  id: string;
  name: string;
  relation?: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM, local time at the birth place
  timeUnsure?: boolean; // they don't know the exact time: 12:00 is used and the chart says so
  place: Place;
  createdAt: number;
}
export type Content = typeof EN;

interface Ctx {
  ready: boolean;
  lang: Lang;
  rtl: boolean;
  t: Strings;
  c: Content;
  setLang: (l: Lang) => void;
  me: Profile | null;
  people: Profile[];
  saveMe: (p: Omit<Profile, 'id' | 'createdAt'>) => void;
  addPerson: (p: Omit<Profile, 'id' | 'createdAt'>) => Profile;
  removePerson: (id: string) => void;
  chartOf: (p: Profile) => Chart;
  ent: Entitlements;
  can: ReturnType<typeof access>;
  purchase: (k: ProductKey) => Promise<BuyResult>;
  restorePurchases: () => Promise<boolean>;
  aiUsed: number;
  noteAiUsed: () => void;
  learned: string[];
  markLearned: (id: string) => void;
  /** Morning message: null until they've been asked. */
  morning: boolean | null;
  setMorning: (on: boolean) => void;
  /** The signed-in account (null = signed out). accountReady is false until the saved session is checked. */
  account: ServerUser | null;
  accountReady: boolean;
  signedIn: (s: Session) => Promise<void>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<boolean>;
  setNewsletter: (on: boolean) => void;
}

const KEY = 'hbd.v1';
const AppCtx = createContext<Ctx | null>(null);

const chartCache = new Map<string, Chart>();
export function computeChart(p: Pick<Profile, 'date' | 'time' | 'place'>): Chart {
  const k = `${p.date}|${p.time}|${p.place.timezone}`;
  const hit = chartCache.get(k);
  if (hit) return hit;
  const b = parseBirth(p.date, p.time);
  if (!b) throw new Error('bad birth data');
  const c = chart(localToUtc(b.y, b.mo, b.d, b.h, b.mi, p.place.timezone));
  chartCache.set(k, c);
  return c;
}

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lang, setLangState] = useState<Lang>(() => (getLocales()[0]?.languageCode === 'ar' ? 'ar' : 'en'));
  const [me, setMe] = useState<Profile | null>(null);
  const [people, setPeople] = useState<Profile[]>([]);
  const [openedAt] = useState<number>(() => Date.now());
  const [startedAt, setStartedAt] = useState<number>(openedAt);
  const [aiUsed, setAiUsed] = useState(0);
  const [learned, setLearned] = useState<string[]>([]);
  const [morning, setMorning] = useState<boolean | null>(null);
  const [storeEnt, setStoreEnt] = useState<Entitlements>(NO_ENTITLEMENTS);
  // Development preview only: purchases made while the store isn't connected.
  const [previewEnt, setPreviewEnt] = useState<Entitlements>(NO_ENTITLEMENTS);
  const [account, setAccount] = useState<ServerUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [accountReady, setAccountReady] = useState(false);

  useEffect(() => { initStore().then(setStoreEnt); }, []);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (!raw) return;
        const s = JSON.parse(raw);
        if (s.lang) setLangState(s.lang);
        if (s.me) setMe(s.me);
        if (Array.isArray(s.people)) setPeople(s.people);
        if (s.startedAt) setStartedAt(s.startedAt);
        if (s.aiUsed) setAiUsed(s.aiUsed);
        if (Array.isArray(s.learned)) setLearned(s.learned);
        if (typeof s.morning === 'boolean') setMorning(s.morning);
        if (__DEV__ && s.previewEnt) setPreviewEnt(s.previewEnt);
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(KEY, JSON.stringify({ v: 1, lang, me, people, startedAt, aiUsed, learned, morning, previewEnt: __DEV__ ? previewEnt : undefined })).catch(() => {});
  }, [ready, lang, me, people, startedAt, aiUsed, learned, morning, previewEnt]);

  // Check the saved session once the phone's data is loaded.
  useEffect(() => {
    if (!ready) return;
    (async () => {
      const tk = await loadToken();
      if (!tk) { setAccountReady(true); return; }
      try {
        const r = await call<{ user: ServerUser }>('get', {}, tk);
        setToken(tk);
        setAccount(r.user);
        linkAccount(r.user.uid).then((e) => e && setStoreEnt(e));
      } catch (e) {
        // Offline: stay signed in with what's on the phone. Signed out on the server: forget the token.
        if ((e as { status?: number }).status === 401) await storeToken(null);
        else { setToken(tk); setAccount({ uid: '', email: '', name: '', method: '', newsletter: true, lang, profile: null, createdAt: '' }); }
      } finally {
        setAccountReady(true);
      }
    })();
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the account in sync with the phone (a moment after each change).
  useEffect(() => {
    if (!ready || !token || !account?.uid) return;
    const id = setTimeout(() => {
      let summary: Record<string, unknown> | undefined;
      if (me) {
        try {
          const c = computeChart(me);
          const all = ['Head', 'Ajna', 'Throat', 'G', 'Heart', 'SolarPlexus', 'Spleen', 'Sacral', 'Root'] as const;
          summary = { type: c.type, authority: c.authority, profile: c.profile, defined: all.filter((k) => c.defined[k]), open: all.filter((k) => !c.defined[k]) };
        } catch { /* bad birth data: skip */ }
      }
      call('save', { profile: { v: 1, me, people, startedAt, aiUsed, learned, morning }, chart: summary, lang }, token).catch(() => {});
    }, 1200);
    return () => clearTimeout(id);
  }, [ready, token, account?.uid, me, people, startedAt, aiUsed, learned, morning, lang]);

  // Re-plan the next month of morning messages whenever the app opens or the person, language or setting changes.
  useEffect(() => {
    if (!ready || !me || morning === null) return;
    let c: Chart;
    try { c = computeChart(me); } catch { return; }
    scheduleMornings({ on: morning, lang, name: me.name, type: c.type, authority: c.authority });
  }, [ready, me, lang, morning]);

  const saveMe = useCallback((p: Omit<Profile, 'id' | 'createdAt'>) => {
    setMe((old) => ({ ...p, id: old?.id ?? uid(), createdAt: old?.createdAt ?? Date.now() }));
  }, []);
  const addPerson = useCallback((p: Omit<Profile, 'id' | 'createdAt'>) => {
    const np = { ...p, id: uid(), createdAt: Date.now() };
    setPeople((list) => [np, ...list]);
    return np;
  }, []);
  const removePerson = useCallback((id: string) => setPeople((list) => list.filter((x) => x.id !== id)), []);

  const ent: Entitlements = {
    tier: storeEnt.tier === 'gold' || previewEnt.tier === 'gold' ? 'gold' : storeEnt.tier ?? previewEnt.tier,
    myChart: storeEnt.myChart || previewEnt.myChart,
    peopleCredits: storeEnt.peopleCredits + previewEnt.peopleCredits,
  };
  const daysSinceStart = Math.floor((openedAt - startedAt) / 86400000);
  const can = access(ent, { daysSinceStart, aiUsed, people: people.length });

  const purchase = useCallback(async (k: ProductKey) => {
    const r = await buy(k);
    if (r.ok && r.ent) setStoreEnt(r.ent);
    else if (r.ok) {
      const p = PRODUCTS[k];
      setPreviewEnt((e) => ({
        tier: p.tier === 'gold' || e.tier === 'gold' ? 'gold' : p.tier ?? e.tier,
        myChart: e.myChart || k === 'my_chart',
        peopleCredits: e.peopleCredits + (k === 'my_people' ? 1 : 0),
      }));
    }
    return r;
  }, []);
  const restorePurchases = useCallback(async () => {
    const e = await restore();
    if (e) setStoreEnt(e);
    return !!e;
  }, []);
  const signedIn = useCallback(async (sess: Session) => {
    await storeToken(sess.token);
    const p = sess.user.profile as { me?: Profile; people?: Profile[]; startedAt?: number; aiUsed?: number; learned?: string[]; morning?: boolean | null } | null;
    // An account that already has a chart (e.g. a new phone): restore it. Otherwise this phone's data is uploaded by the sync effect.
    if (p && p.me) {
      setMe(p.me);
      if (Array.isArray(p.people)) setPeople(p.people);
      if (p.startedAt) setStartedAt(p.startedAt);
      if (typeof p.aiUsed === 'number') setAiUsed((n) => Math.max(n, p.aiUsed ?? 0));
      if (Array.isArray(p.learned)) setLearned(p.learned);
      if (typeof p.morning === 'boolean') setMorning(p.morning);
    }
    setToken(sess.token);
    setAccount(sess.user);
    const e = await linkAccount(sess.user.uid);
    if (e) setStoreEnt(e);
  }, []);
  const clearPhone = useCallback(async () => {
    await storeToken(null);
    await unlinkAccount();
    setToken(null);
    setAccount(null);
    setMe(null);
    setPeople([]);
    setLearned([]);
    setMorning(null);
    setStoreEnt(await initStore());
  }, []);
  const signOut = useCallback(async () => {
    if (token) await call('signout', {}, token).catch(() => {});
    await clearPhone();
  }, [token, clearPhone]);
  const deleteAccount = useCallback(async () => {
    if (!token) return false;
    try { await call('delete', {}, token); } catch { return false; }
    await clearPhone();
    return true;
  }, [token, clearPhone]);
  const setNewsletter = useCallback((on: boolean) => {
    setAccount((a) => (a ? { ...a, newsletter: on } : a));
    if (token) call('save', { newsletter: on, profile: { v: 1, me, people, startedAt, aiUsed, learned, morning }, lang }, token).catch(() => {});
  }, [token, me, people, startedAt, aiUsed, learned, morning, lang]);
  const noteAiUsed = useCallback(() => setAiUsed((n) => n + 1), []);
  const markLearned = useCallback((id: string) => setLearned((l) => (l.includes(id) ? l : [...l, id])), []);

  const value: Ctx = {
    ready, lang, rtl: lang === 'ar', t: STRINGS[lang], c: (lang === 'ar' ? AR : EN) as Content,
    setLang: setLangState, me, people, saveMe, addPerson, removePerson, chartOf: computeChart,
    ent, can, purchase, restorePurchases, aiUsed, noteAiUsed, learned, markLearned, morning, setMorning,
    account, accountReady, signedIn, signOut, deleteAccount, setNewsletter,
  };
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const v = useContext(AppCtx);
  if (!v) throw new Error('useApp outside provider');
  return v;
}
