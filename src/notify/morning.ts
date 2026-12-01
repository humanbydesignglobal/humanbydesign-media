// Morning message: a local notification at 8am, scheduled by the phone itself.
// No server, no push token, no data leaves the device. We schedule the next 30
// mornings each time the app opens (iOS keeps up to 64 pending), each with its
// own message, so it keeps going for a month even if they don't open the app.
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { morningMessage, MORNING_TITLE } from '../content/morning';
import type { AuthorityId, TypeId } from '../engine/hd';
import type { Lang } from '../i18n/strings';

const DAYS = 30;
const HOUR = 8;
const CHANNEL = 'morning';
const supported = Platform.OS === 'ios' || Platform.OS === 'android';

if (supported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
  });
}

export type NotifyStatus = 'unsupported' | 'undetermined' | 'granted' | 'denied';

export async function notifyStatus(): Promise<NotifyStatus> {
  if (!supported) return 'unsupported';
  try {
    const p = await Notifications.getPermissionsAsync();
    if (p.granted || p.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL) return 'granted';
    return p.canAskAgain ? 'undetermined' : 'denied';
  } catch {
    return 'unsupported';
  }
}

export async function askToNotify(): Promise<boolean> {
  if (!supported) return false;
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync(CHANNEL, { name: 'Morning message', importance: Notifications.AndroidImportance.DEFAULT });
    }
    const r = await Notifications.requestPermissionsAsync({ ios: { allowAlert: true, allowSound: true, allowBadge: false } });
    return r.granted || r.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
  } catch {
    return false;
  }
}

const dayIndex = (d: Date) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);

/** Replaces any pending morning messages with the next 30, in the person's language and design. */
export async function scheduleMornings(o: { on: boolean; lang: Lang; name: string; type: TypeId; authority: AuthorityId }) {
  if (!supported) return;
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    if (!o.on || (await notifyStatus()) !== 'granted') return;
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync(CHANNEL, { name: 'Morning message', importance: Notifications.AndroidImportance.DEFAULT });
    }
    const now = new Date();
    const first = new Date(now.getFullYear(), now.getMonth(), now.getDate(), HOUR, 0, 0);
    if (first <= now) first.setDate(first.getDate() + 1);
    const title = MORNING_TITLE[o.lang](o.name.split(' ')[0] ?? '');
    for (let i = 0; i < DAYS; i++) {
      const date = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i, HOUR, 0, 0);
      await Notifications.scheduleNotificationAsync({
        content: { title, body: morningMessage(o.lang, o.type, o.authority, dayIndex(date)), data: { url: '/' } },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, ...(Platform.OS === 'android' ? { channelId: CHANNEL } : {}) },
      });
    }
  } catch {
    // A missed schedule is never worth a crash; we try again next time the app opens.
  }
}
