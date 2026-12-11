import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { C } from '../theme';
import { Button, Card, Txt } from './ui';
import { useApp } from '../state/AppState';
import { GenZ } from './GenZ';

/** A gentle locked block that opens the plans screen. */
export type PitchFrom = 'chart' | 'columns' | 'taste' | 'daily' | 'people' | 'ask' | 'settings';

export function Lock({ title, text, cta, onPress, note, from = 'chart' }: { title?: string; text: string; cta: string; onPress?: () => void; note?: boolean; from?: PitchFrom }) {
  const { lang } = useApp();
  return (
    <Card dark style={{ gap: 14, paddingVertical: 26 }}>
      {note ? <GenZ k="lock" dark side="end" rot={-4} size={lang === 'ar' ? 18 : 25} /> : null}
      {title ? <Txt v="hand" color={C.redDark}>{title}</Txt> : null}
      <Txt color={C.cream}>{text}</Txt>
      <View style={{ marginTop: 4 }}>
        <Button kind="light" title={cta} onPress={onPress ?? (() => router.push({ pathname: '/paywall', params: { from } }))} />
      </View>
    </Card>
  );
}

const RL = {
  en: {
    mine: 'This part is read from your own chart. Open it once with My Chart, or with Silver.',
    other: (n: string) => `${n}'s personal reading, and how the two of you meet, opens with Silver.`,
    columns: 'The red and black columns show the 26 planetary activations behind your chart. They open with My Chart or Silver.',
    sky: 'You have had 5 mornings of your own sky. Keep them coming with Silver.',
    full: 'You have seen the outline. Your full reading goes through every centre, channel and gate in your chart and tells you what each one means for your work, your love and your rest.',
    fullTitle: 'Your full reading is ready',
    cta: 'See plans',
  },
  ar: {
    mine: 'هذا الجزء مقروء من خريطتك أنت. افتحه مرة واحدة مع My Chart، أو مع Silver.',
    other: (n: string) => `القراءة الشخصية لـ${n}، وكيف تلتقيان، تُفتح مع Silver.`,
    columns: 'يُظهر العمودان الأحمر والأسود 26 تفعيلًا كوكبيًا خلف خريطتك. يُفتحان مع My Chart أو Silver.',
    sky: 'عشت خمسة صباحات مع سمائك الخاصة. استمرّ فيها مع Silver.',
    full: 'رأيت الخطوط العريضة. قراءتك الكاملة تمرّ على كل مركز وقناة وبوابة في خريطتك، وتشرح ما يعنيه كلٌّ منها لعملك وحبّك وراحتك.',
    fullTitle: 'قراءتك الكاملة جاهزة',
    cta: 'اطّلع على الخطط',
  },
};

const FROM: Record<string, PitchFrom> = { mine: 'chart', other: 'people', columns: 'columns', sky: 'daily', full: 'chart' };

/** The lock shown in a personal tab or section for free users. */
export function ReadingLock({ name, kind = 'mine' }: { name?: string; kind?: 'mine' | 'other' | 'columns' | 'sky' | 'full' }) {
  const { lang } = useApp();
  const x = RL[lang];
  const text = kind === 'other' ? x.other(name ?? '') : x[kind];
  return <Lock title={kind === 'full' ? x.fullTitle : undefined} text={text} cta={x.cta} note={kind === 'full' || kind === 'mine'} from={FROM[kind]} />;
}
