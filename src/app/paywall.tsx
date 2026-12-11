import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Image, Linking, Pressable, View } from 'react-native';
import { type ProductKey, type Tier } from '../billing/plans';
import { hasFreeTrial, previewPurchases, priceOf, storeConnected } from '../billing/store';
import { BackLink } from '../components/BackLink';
import { Button, Screen, Txt, useDir } from '../components/ui';
import { GenZ } from '../components/GenZ';
import { useApp } from '../state/AppState';
import { useLabels } from '../components/ChartView';
import type { PitchFrom } from '../components/Lock';
import { C } from '../theme';

// Buyer psychology (Cici, 12 Dec 2026: "when is the best time for us to pitch the silver and gold").
// The plans screen speaks to the moment that opened it (see content/app-pitch-moments.md):
// own chart -> the one-time reading first; daily sky -> keep the habit (Silver);
// people -> Silver; Ask -> Gold. First purchase defaults to monthly: less risk for a new app.
const PITCH = {
  en: {
    chart: { title: (ty: string) => `Your full ${ty} reading`, lead: 'Every centre, channel and gate in your chart, read for you, with what it means for your work, your love and your rest.' },
    columns: { title: () => 'The 26 activations behind you', lead: 'The red and black columns show every planet in your design and personality, and which gate and line it switches on. Each one opens to a reading for you.' },
    taste: { title: () => 'That was one chapter of seven', lead: 'The rest of your reading goes this deep: your authority, your profile, every centre, channel and gate in your chart.' },
    daily: { title: () => 'Keep your mornings', lead: 'Your practice, your authority check-in and how today\'s sky meets your own chart, every single day.' },
    people: { title: () => 'Understand the people you love', lead: 'Add everyone who matters. See their full design, and exactly where the two of you spark, lead and bend.' },
    ask: { title: () => 'Keep the conversation going', lead: 'Ask anything, as often as you like. Every answer is written for your exact chart and today\'s sky.' },
    settings: null,
    trust: 'Written by Cici, Human Design teacher. Cancel any time in the App Store.',
    first: 'Best for you right now',
  },
  ar: {
    chart: { title: (ty: string) => `قراءتك الكاملة كـ${ty}`, lead: 'كل مركز وقناة وبوابة في خريطتك، مقروءة لك، مع ما تعنيه لعملك وحبّك وراحتك.' },
    columns: { title: () => 'التفعيلات الستة والعشرون خلفك', lead: 'يُظهر العمودان الأحمر والأسود كل كوكب في تصميمك وشخصيتك، وأيّ بوابة وخط يفعّل. وكل واحد منها يفتح قراءةً لك.' },
    taste: { title: () => 'كان هذا فصلًا من سبعة', lead: 'بقية قراءتك بهذا العمق: سلطتك الداخلية، البروفايل، وكل مركز وقناة وبوابة في خريطتك.' },
    daily: { title: () => 'حافظ على صباحاتك', lead: 'تمرينك، وتفقّد سلطتك الداخلية، وكيف تلتقي سماء اليوم بخريطتك أنت، كل يوم.' },
    people: { title: () => 'افهم من تحبّ', lead: 'أضف كل من يهمّك. شاهد تصميمه كاملًا، وأين تلتقيان بالضبط: أين تشتعل الشرارة، ومن يقود، ومن يلين.' },
    ask: { title: () => 'تابع الحديث', lead: 'اسأل ما شئت، متى شئت. كل جواب مكتوب لخريطتك بالضبط ولسماء اليوم.' },
    settings: null,
    trust: 'كتبتها سيسي، معلّمة التصميم البشري. يمكنك الإلغاء في أي وقت من App Store.',
    first: 'الأنسب لك الآن',
  },
};

export default function Paywall() {
  const { t, ent, purchase, restorePurchases, lang, me, chartOf } = useApp();
  const { from } = useLocalSearchParams<{ from?: PitchFrom }>();
  const L = useLabels();
  const { row } = useDir();
  const P = PITCH[lang];
  const ctx = from && P[from] ? P[from] : null;
  const typeName = me ? L.type(chartOf(me).type).name : '';
  const chartFirst = from === 'chart' || from === 'columns' || from === 'taste';
  const [period, setPeriod] = useState<'month' | 'year'>('month');
  const [tier, setTier] = useState<Tier>(from === 'ask' ? 'gold' : 'silver');
  const [busy, setBusy] = useState<ProductKey | 'restore' | null>(null);
  const [msg, setMsg] = useState('');

  const subKey = `${tier}_${period === 'month' ? 'monthly' : 'yearly'}` as ProductKey;
  const per = period === 'month' ? t.perMonth : t.perYear;

  async function go(k: ProductKey) {
    setMsg('');
    setBusy(k);
    const r = await purchase(k);
    setBusy(null);
    if (r.ok) router.back();
    else if (r.unavailable) setMsg(t.unavailable);
  }
  async function doRestore() {
    setBusy('restore');
    const ok = await restorePurchases();
    setBusy(null);
    setMsg(!storeConnected ? t.unavailable : ok ? t.restored : t.nothingRestored);
  }

  const tierCard = (k: Tier) => {
    const on = tier === k;
    const key = `${k}_${period === 'month' ? 'monthly' : 'yearly'}` as ProductKey;
    const features = k === 'gold' ? t.goldFeatures : t.silverFeatures;
    const current = ent.tier === k;
    return (
      <Pressable
        key={k}
        onPress={() => setTier(k)}
        accessibilityRole="radio"
        accessibilityState={{ selected: on }}
        style={{ borderRadius: 20, borderWidth: 1.5, borderColor: on ? C.redDark : 'rgba(244,238,230,0.2)', backgroundColor: on ? C.esp2 : 'transparent', padding: 20, gap: 10 }}
      >
        <View style={{ flexDirection: row, alignItems: 'baseline', justifyContent: 'space-between' }}>
          <Txt v="title" color={C.cream} style={{ fontSize: 28, lineHeight: 34 }}>{k === 'gold' ? t.gold : t.silver}</Txt>
          <Txt v="medium" color={C.cream}>{`${priceOf(key)} ${per}`}</Txt>
        </View>
        {current ? <Txt v="label" color={C.redDark}>{t.current}</Txt> : null}
        {!current && hasFreeTrial(key) ? <Txt v="label" color={C.redDark}>{t.trialBadge}</Txt> : null}
        {features.map((f) => (
          <View key={f} style={{ flexDirection: row, gap: 10, alignItems: 'flex-start' }}>
            <Txt color={C.redDark}>✓</Txt>
            <Txt color={C.mutedDark} style={{ flex: 1 }}>{f}</Txt>
          </View>
        ))}
      </Pressable>
    );
  };

  const once = (k: ProductKey, title: string, note: string, owned?: boolean) => (
    <Pressable
      onPress={() => !owned && go(k)}
      disabled={owned || !!busy}
      style={({ pressed }) => ({ flexDirection: row, alignItems: 'center', gap: 12, paddingVertical: 16, borderTopWidth: 1, borderColor: 'rgba(244,238,230,0.15)', opacity: pressed ? 0.7 : 1 })}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Txt v="medium" color={C.cream}>{title}</Txt>
        <Txt v="small" color={C.mutedDark}>{note}</Txt>
      </View>
      <Txt v="medium" color={owned ? C.mutedDark : C.cream}>{owned ? t.unlocked : priceOf(k)}</Txt>
    </Pressable>
  );

  return (
    <Screen dark>
      <BackLink light />
      <View style={{ alignItems: 'center', gap: 14, marginTop: 4 }}>
        <Image source={require('../../assets/seal.png')} style={{ width: 64, height: 64 }} />
        <Txt v="display" center color={C.cream} style={{ fontSize: 38 }}>{ctx ? ctx.title(typeName) : t.pwTitle}</Txt>
        <GenZ k="paywall" dark side="center" rot={-4} />
        <Txt center color={C.mutedDark}>{ctx ? ctx.lead : t.pwLead}</Txt>
        <Txt v="small" center color={C.cream} style={{ opacity: 0.8 }}>{P.trust}</Txt>
      </View>

      {chartFirst && !ent.myChart && ent.tier === null ? (
        <View style={{ marginTop: 22, borderRadius: 20, borderWidth: 1.5, borderColor: C.redDark, backgroundColor: C.esp2, padding: 20, gap: 8 }}>
          <Txt v="label" color={C.redDark}>{P.first}</Txt>
          <View style={{ flexDirection: row, alignItems: 'baseline', justifyContent: 'space-between' }}>
            <Txt v="title" color={C.cream} style={{ fontSize: 26, lineHeight: 34, flex: 1 }}>{t.onceChart}</Txt>
            <Txt v="medium" color={C.cream}>{priceOf('my_chart')}</Txt>
          </View>
          <Txt color={C.mutedDark}>{t.onceChartNote}</Txt>
          <Button kind="light" title={t.choose(priceOf('my_chart'))} loading={busy === 'my_chart'} onPress={() => go('my_chart')} />
        </View>
      ) : null}

      <View style={{ flexDirection: row, marginTop: 26, marginBottom: 16, backgroundColor: C.esp2, borderRadius: 999, padding: 4 }}>
        {(['month', 'year'] as const).map((p) => (
          <Pressable key={p} onPress={() => setPeriod(p)} style={{ flex: 1, minHeight: 44, borderRadius: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: period === p ? C.cream : 'transparent' }}>
            <Txt v="medium" center color={period === p ? C.esp : C.cream} style={{ fontSize: 14 }}>
              {p === 'month' ? t.monthly : `${t.yearly} · ${t.yearlySave}`}
            </Txt>
          </Pressable>
        ))}
      </View>

      <View style={{ gap: 12 }}>
        {from === 'ask' ? <>{tierCard('gold')}{tierCard('silver')}</> : <>{tierCard('silver')}{tierCard('gold')}</>}
      </View>

      <View style={{ marginTop: 18 }}>
        <Button kind="light" title={hasFreeTrial(subKey) ? t.startTrial : t.choose(`${priceOf(subKey)} ${per}`)} loading={busy === subKey} onPress={() => go(subKey)} />
        {hasFreeTrial(subKey) ? (
          <Txt v="small" center color={C.cream} style={{ marginTop: 10 }}>{t.trialThen(`${priceOf(subKey)} ${per}`)}</Txt>
        ) : null}
      </View>

      <Txt v="label" color={C.redDark} style={{ marginTop: 34, marginBottom: 4 }}>{t.orOnce}</Txt>
      {once('my_chart', t.onceChart, t.onceChartNote, ent.myChart || ent.tier !== null)}
      {once('my_people', t.oncePeople, t.oncePeopleNote, ent.tier !== null)}

      {msg ? <Txt center color={C.redDark} style={{ marginTop: 16 }}>{msg}</Txt> : null}
      {previewPurchases ? <Txt v="small" center color={C.mutedDark} style={{ marginTop: 16 }}>{t.previewNote}</Txt> : null}

      <Pressable onPress={doRestore} style={{ alignSelf: 'center', padding: 14, marginTop: 10 }}>
        <Txt v="medium" color={C.cream}>{busy === 'restore' ? '…' : t.restore}</Txt>
      </Pressable>
      <Txt v="small" center color={C.mutedDark} style={{ fontSize: 12, lineHeight: 18 }}>{t.legal}</Txt>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 22, marginTop: 12 }}>
        <Pressable onPress={() => Linking.openURL('https://humanbydesign.global/terms')}><Txt v="small" color={C.cream}>{t.terms}</Txt></Pressable>
        <Pressable onPress={() => Linking.openURL('https://humanbydesign.global/privacy')}><Txt v="small" color={C.cream}>{t.privacyPolicy}</Txt></Pressable>
      </View>
    </Screen>
  );
}
