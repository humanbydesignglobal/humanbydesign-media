import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { C } from '../theme';
import { Button, Card, Txt } from './ui';
import { useApp } from '../state/AppState';
import { GenZ } from './GenZ';

/** A gentle locked block that opens the plans screen. */
export function Lock({ title, text, cta, onPress, note }: { title?: string; text: string; cta: string; onPress?: () => void; note?: boolean }) {
  const { lang } = useApp();
  return (
    <Card dark style={{ gap: 14, paddingVertical: 26 }}>
      {note ? <GenZ k="lock" dark side="end" rot={-4} size={lang === 'ar' ? 18 : 25} /> : null}
      {title ? <Txt v="hand" color={C.redDark}>{title}</Txt> : null}
      <Txt color={C.cream}>{text}</Txt>
      <View style={{ marginTop: 4 }}>
        <Button kind="light" title={cta} onPress={onPress ?? (() => router.push('/paywall'))} />
      </View>
    </Card>
  );
}

const RL = {
  en: {
    mine: 'This part is read from your own chart. Unlock it with Silver, or once with My Chart.',
    other: (n: string) => `${n}'s personal reading opens with Silver or Gold.`,
    columns: 'The red and black columns show the 26 planetary activations behind your chart. They open with Silver or My Chart.',
    sky: 'See how today\'s sky meets your own chart with Silver.',
    cta: 'See plans',
  },
  ar: {
    mine: 'هالجزء منقرا من خريطتك إنت. بينفتح مع Silver، أو مرّة وحدة مع My Chart.',
    other: (n: string) => `القراءة الشخصيّة لـ ${n} بتنفتح مع Silver أو Gold.`,
    columns: 'العامودين الأحمر والأسود فيهم الـ 26 تفعيل كوكبي ورا خريطتك. بينفتحوا مع Silver أو My Chart.',
    sky: 'شوف كيف سما اليوم بتلتقي مع خريطتك إنت مع Silver.',
    cta: 'شوف الخطط',
  },
};

/** The lock shown in a personal tab or section for free users. */
export function ReadingLock({ name, kind = 'mine' }: { name?: string; kind?: 'mine' | 'other' | 'columns' | 'sky' }) {
  const { lang } = useApp();
  const x = RL[lang];
  const text = kind === 'other' ? x.other(name ?? '') : x[kind];
  return <Lock text={text} cta={x.cta} note />;
}
