// Account in Me (settings): who is signed in, the newsletter switch, sign out, and delete account
// (Apple requires in-app account deletion). Deleting asks once more before anything is removed.
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { Button, Card, Txt, useDir } from './ui';

const X = {
  en: {
    label: 'Your account', signedAs: (e: string, m: string) => `Signed in ${m.startsWith('apple') ? 'with Apple' : 'with email'}${e ? ` as ${e}` : ''}.`,
    news: 'Cici’s emails about my design', on: 'On', off: 'Off', out: 'Sign out',
    del: 'Delete my account',
    delAsk: 'This deletes your account, your saved chart and your people from our server, and signs you out on this phone. Purchases stay with your Apple ID. This can’t be undone.',
    delYes: 'Yes, delete everything', cancel: 'Keep my account', delFail: 'We couldn’t delete it right now. Check your connection and try again.',
  },
  ar: {
    label: 'حسابك', signedAs: (e: string, m: string) => `مسجّل الدخول ${m.startsWith('apple') ? 'عبر Apple' : 'بالبريد الإلكتروني'}${e ? ` (${e})` : ''}.`,
    news: 'رسائل سيسي عن تصميمي', on: 'مفعّلة', off: 'متوقّفة', out: 'تسجيل الخروج',
    del: 'احذف حسابي',
    delAsk: 'سيُحذف حسابك وخريطتك المحفوظة وأحبّاؤك من خوادمنا، وسيُسجَّل خروجك على هذا الهاتف. تبقى المشتريات مرتبطة بحساب Apple الخاص بك. لا يمكن التراجع عن الحذف.',
    delYes: 'نعم، احذف كل شيء', cancel: 'أبقِ حسابي', delFail: 'تعذّر الحذف الآن. تحقّق من الاتصال وحاول مرة أخرى.',
  },
};

export function AccountSection() {
  const { lang, account, signOut, deleteAccount, setNewsletter } = useApp();
  const { row } = useDir();
  const x = X[lang];
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  if (!account) return null;
  return (
    <>
      <Txt v="label" style={{ marginTop: 30, marginBottom: 12 }}>{x.label}</Txt>
      <Card style={{ gap: 12 }}>
        <Txt>{x.signedAs(account.email, account.method)}</Txt>
        <View style={{ flexDirection: row, alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <Txt style={{ flex: 1 }}>{x.news}</Txt>
          <Pressable
            onPress={() => setNewsletter(!account.newsletter)}
            accessibilityRole="switch"
            accessibilityState={{ checked: account.newsletter }}
            style={{ minWidth: 76, height: 40, borderRadius: 999, borderWidth: 1, borderColor: account.newsletter ? C.esp : C.line, backgroundColor: account.newsletter ? C.esp : C.card, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14 }}
          >
            <Txt v="medium" color={account.newsletter ? C.cream : C.ink}>{account.newsletter ? x.on : x.off}</Txt>
          </Pressable>
        </View>
        <Button kind="ghost" title={x.out} onPress={async () => { await signOut(); router.replace('/welcome'); }} />
        {!ask ? (
          <Pressable onPress={() => setAsk(true)} style={{ paddingVertical: 6 }}>
            <Txt v="small" color={C.red} center>{x.del}</Txt>
          </Pressable>
        ) : (
          <View style={{ gap: 10 }}>
            <Txt v="small">{x.delAsk}</Txt>
            <Button
              title={x.delYes}
              loading={busy}
              onPress={async () => {
                setBusy(true); setErr('');
                const ok = await deleteAccount();
                setBusy(false);
                if (ok) router.replace('/welcome'); else setErr(x.delFail);
              }}
            />
            <Button kind="ghost" title={x.cancel} onPress={() => setAsk(false)} />
            {err ? <Txt v="small" color={C.red}>{err}</Txt> : null}
          </View>
        )}
      </Card>
    </>
  );
}
