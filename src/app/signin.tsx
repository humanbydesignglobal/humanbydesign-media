// Sign in (Cici, 3 Dec 2026: no more using the app without an account).
// Right after "Begin" on the welcome screen, and for anyone already using the app without one.
// Sign in with Apple (iPhone) or an email code. "Send me Cici's emails" is ticked by default.
import * as AppleAuthentication from 'expo-apple-authentication';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, Linking, Platform, Pressable, View } from 'react-native';
import { AccountError, call, type Session } from '../account/api';
import { Button, Field, Screen, Txt, useDir } from '../components/ui';
import { GenZ } from '../components/GenZ';
import { useApp } from '../state/AppState';
import { C } from '../theme';

const X = {
  en: {
    kicker: 'Your account',
    title: 'Keep your design safe.',
    lead: 'Create your account so your chart, your people and your purchases are always here, on any phone.',
    newTitle: 'Welcome back.',
    newLead: 'Sign in to keep your chart and your people with you.',
    or: 'or use your email',
    email: 'Your email',
    send: 'Send my code',
    codeSent: (e: string) => `We sent a 6-digit code to ${e}. It can take a minute, and sometimes lands in spam.`,
    code: 'The 6-digit code',
    go: 'Continue',
    other: 'Use a different email',
    resend: 'Send a new code',
    news: 'Send me Cici’s emails about my design',
    legal: 'By continuing you agree to the',
    terms: 'Terms', and: 'and', privacy: 'Privacy Policy',
    err: {
      bad_email: 'That email doesn’t look right.', wait: 'A code is already on its way. Give it a minute.',
      wrong_code: 'That code isn’t right. Check the email and try again.', expired: 'That code has expired. Send a new one.',
      too_many: 'Too many tries. Send a new code.', offline: 'No connection. Check your internet and try again.',
      apple: 'Apple sign-in didn’t go through. Try again, or use your email.', server: 'Something went wrong on our side. Try again in a moment.',
    } as Record<string, string>,
  },
  ar: {
    kicker: 'حسابك',
    title: 'احفظ تصميمك بأمان.',
    lead: 'أنشئ حسابك لتبقى خريطتك وأحبّاؤك ومشترياتك معك دائمًا، على أي هاتف.',
    newTitle: 'أهلًا بعودتك.',
    newLead: 'سجّل الدخول إلى حسابك لتبقى خريطتك وأحبّاؤك معك.',
    or: 'أو استخدم بريدك الإلكتروني',
    email: 'بريدك الإلكتروني',
    send: 'أرسل الرمز',
    codeSent: (e: string) => `أرسلنا رمزًا من ٦ أرقام إلى ${e}. قد يستغرق وصوله دقيقة، وأحيانًا يصل إلى البريد غير المرغوب فيه.`,
    code: 'الرمز المكوّن من ٦ أرقام',
    go: 'متابعة',
    other: 'استخدم بريدًا آخر',
    resend: 'أرسل رمزًا جديدًا',
    news: 'أرسلوا لي رسائل سيسي عن تصميمي',
    legal: 'بالمتابعة، أنت توافق على',
    terms: 'الشروط', and: 'و', privacy: 'سياسة الخصوصية',
    err: {
      bad_email: 'يبدو أن البريد الإلكتروني غير صحيح.', wait: 'هناك رمز في الطريق. انتظر دقيقة.',
      wrong_code: 'الرمز غير صحيح. راجع بريدك وحاول مرة أخرى.', expired: 'انتهت صلاحية الرمز. اطلب رمزًا جديدًا.',
      too_many: 'محاولات كثيرة. اطلب رمزًا جديدًا.', offline: 'لا يوجد اتصال. تحقّق من الإنترنت وحاول مرة أخرى.',
      apple: 'لم يكتمل الدخول عبر Apple. حاول مرة أخرى، أو استخدم بريدك الإلكتروني.', server: 'حدث خطأ من جهتنا. حاول بعد قليل.',
    } as Record<string, string>,
  },
};

export default function SignIn() {
  const { lang, me, signedIn } = useApp();
  const { row } = useDir();
  const x = X[lang];
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [busy, setBusy] = useState<'' | 'apple' | 'send' | 'verify'>('');
  const [err, setErr] = useState('');
  const [news, setNews] = useState(true);
  const [apple, setApple] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'ios') AppleAuthentication.isAvailableAsync().then(setApple).catch(() => setApple(false));
  }, []);

  const fail = (e: unknown) => setErr(x.err[(e as AccountError).code] ?? x.err.server);
  const done = async (s: Session) => {
    await signedIn(s);
    router.replace(s.user.profile && (s.user.profile as { me?: unknown }).me ? '/chart' : me ? '/chart' : '/birth');
  };

  const withApple = async () => {
    setErr(''); setBusy('apple');
    try {
      const cred = await AppleAuthentication.signInAsync({
        requestedScopes: [AppleAuthentication.AppleAuthenticationScope.FULL_NAME, AppleAuthentication.AppleAuthenticationScope.EMAIL],
      });
      const name = [cred.fullName?.givenName, cred.fullName?.familyName].filter(Boolean).join(' ');
      const s = await call<Session>('apple', { identityToken: cred.identityToken, name, newsletter: news, lang });
      await done(s);
    } catch (e) {
      const c = (e as { code?: string }).code;
      if (c !== 'ERR_REQUEST_CANCELED') setErr(e instanceof AccountError ? x.err[e.code] ?? x.err.server : x.err.apple);
    } finally {
      setBusy('');
    }
  };

  const sendCode = async () => {
    setErr(''); setBusy('send');
    try {
      await call('email-start', { email: email.trim(), lang });
      setStep('code');
    } catch (e) { fail(e); } finally { setBusy(''); }
  };

  const verify = async () => {
    setErr(''); setBusy('verify');
    try {
      const s = await call<Session>('email-verify', { email: email.trim(), code, newsletter: news, lang });
      await done(s);
    } catch (e) { fail(e); } finally { setBusy(''); }
  };

  const Check = (
    <Pressable onPress={() => setNews((v) => !v)} accessibilityRole="checkbox" accessibilityState={{ checked: news }} style={{ flexDirection: row, gap: 10, alignItems: 'center', paddingVertical: 6 }}>
      <View style={{ width: 22, height: 22, borderRadius: 5, borderWidth: 1.5, borderColor: C.ink, backgroundColor: news ? C.esp : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {news ? <Txt v="medium" color={C.cream} style={{ fontSize: 13, lineHeight: 16 }}>✓</Txt> : null}
      </View>
      <Txt v="small" style={{ flex: 1 }}>{x.news}</Txt>
    </Pressable>
  );

  return (
    <Screen>
      <View style={{ gap: 10, marginTop: 24, marginBottom: 26 }}>
        <Image source={require('../../assets/seal.png')} style={{ width: 56, height: 56, marginBottom: 6 }} accessibilityIgnoresInvertColors />
        <Txt v="label" color={C.red}>{x.kicker}</Txt>
        <Txt v="display">{me ? x.newTitle : x.title}</Txt>
        <GenZ k="signin" side="end" rot={3} />
        <Txt>{me ? x.newLead : x.lead}</Txt>
      </View>

      {step === 'email' ? (
        <View style={{ gap: 14 }}>
          {apple ? (
            <>
              <AppleAuthentication.AppleAuthenticationButton
                buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
                buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
                cornerRadius={999}
                style={{ width: '100%', height: 52, opacity: busy === 'apple' ? 0.6 : 1 }}
                onPress={withApple}
              />
              <Txt v="small" center color={C.muted}>{x.or}</Txt>
            </>
          ) : null}
          <Field label={x.email} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" textContentType="emailAddress" style={{ textAlign: 'left', writingDirection: 'ltr' }} />
          <Button title={x.send} onPress={sendCode} loading={busy === 'send'} disabled={!/\S+@\S+\.\S+/.test(email)} />
        </View>
      ) : (
        <View style={{ gap: 14 }}>
          <Txt>{x.codeSent(email.trim())}</Txt>
          <Field label={x.code} value={code} onChangeText={(v) => setCode(v.replace(/\D/g, '').slice(0, 6))} keyboardType="number-pad" autoComplete="one-time-code" textContentType="oneTimeCode" maxLength={6} style={{ textAlign: 'left', writingDirection: 'ltr', letterSpacing: 6, fontSize: 22 }} />
          <Button title={x.go} onPress={verify} loading={busy === 'verify'} disabled={code.length !== 6} />
          <View style={{ flexDirection: row, justifyContent: 'space-between' }}>
            <Pressable onPress={() => { setStep('email'); setCode(''); setErr(''); }}><Txt v="small" color={C.red}>{x.other}</Txt></Pressable>
            <Pressable onPress={sendCode}><Txt v="small" color={C.red}>{x.resend}</Txt></Pressable>
          </View>
        </View>
      )}

      {err ? <Txt v="small" color={C.red} style={{ marginTop: 14 }}>{err}</Txt> : null}
      <View style={{ marginTop: 22 }}>{Check}</View>
      <Txt v="small" color={C.muted} style={{ marginTop: 10 }}>
        {`${x.legal} `}
        <Txt v="small" color={C.red} onPress={() => Linking.openURL('https://humanbydesign.global/terms')}>{x.terms}</Txt>
        {lang === 'ar' ? ` ${x.and}` : ` ${x.and} `}
        <Txt v="small" color={C.red} onPress={() => Linking.openURL('https://humanbydesign.global/privacy')}>{x.privacy}</Txt>
        .
      </Txt>
    </Screen>
  );
}
