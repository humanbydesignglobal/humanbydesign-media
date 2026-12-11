import { router } from 'expo-router';
import React, { useState } from 'react';
import { Linking, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { AUTH_LABELS, CENTRE_LABELS, CHANNEL_AR, DEF_LABELS, TYPE_LABELS } from '../content/extra';
import { type Chart, type CentreId } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C, F } from '../theme';
import { Bodygraph } from './Bodygraph';
import { DesignMenu, openTopic } from './DesignMenu';
import { ReadingLock } from './Lock';
import { ExplainSheet, type Pick } from './ExplainSheet';
import { TypeSeal } from './TypeSeal';
import { Pill, Txt, useDir } from './ui';
import { GenZ } from './GenZ';

export function useLabels() {
  const { lang, c } = useApp();
  return {
    type: (t: Chart['type']) => TYPE_LABELS[lang][t],
    auth: (a: Chart['authority']) => AUTH_LABELS[lang][a],
    centre: (k: CentreId) => CENTRE_LABELS[lang][k],
    def: (d: string) => DEF_LABELS[lang][d] ?? d,
    channel: (key: string) => ({
      name: (c.channels as Record<string, { name: string; text: string }>)[key]?.name ?? key,
      text: lang === 'ar' ? CHANNEL_AR[key] ?? '' : (c.channels as Record<string, { text: string }>)[key]?.text ?? '',
    }),
    gate: (g: number) => (c.gates as Record<string, { name: string; text: string }>)[String(g)],
  };
}

export function ChartHeader({ chart, name, other, who = 'me', unsure }: { chart: Chart; name?: string; other?: boolean; who?: string; unsure?: boolean }) {
  const { t, c, lang } = useApp();
  const L = useLabels();
  const { row } = useDir();
  const T = L.type(chart.type);
  return (
    <View style={{ gap: 14 }}>
      {name ? <Txt v="hand">{name}</Txt> : null}
      <Txt v="label">{other && name ? t.theyAre(name) : t.youAre}</Txt>
      <View style={{ flexDirection: row, alignItems: 'center', gap: 14 }}>
        <TypeSeal type={chart.type} size={72} />
        <Txt v="display" style={{ flex: 1 }}>{T.name}</Txt>
      </View>
      {other ? null : <GenZ type={chart.type} side="end" rot={-4} style={{ marginTop: -6 }} />}
      <Txt v="italic" color={C.muted}>{other && name
        ? lang === 'ar' ? `هبة ${name}: ` + T.gift : `${name}’s gift: ` + T.gift.charAt(0).toLowerCase() + T.gift.slice(1)
        : lang === 'ar' ? 'هبتك: ' + T.gift : 'Your gift: ' + T.gift.charAt(0).toLowerCase() + T.gift.slice(1)}</Txt>
      {unsure ? (
        <View style={{ borderRadius: 16, borderWidth: 1, borderColor: C.red, padding: 14, gap: 6 }}>
          <Txt v="medium" color={C.red}>{lang === 'ar' ? 'وقت الولادة تقريبي' : 'Your birth time is a guess'}</Txt>
          <Txt v="small" color={C.ink}>{lang === 'ar' ? 'استخدمنا الساعة 12 ظهرًا. النوع والسلطة الداخلية والبروفايل قد تتغيّر بالوقت الحقيقي. اسأل العائلة أو تحقّق من شهادة الميلاد، أو احجز قراءة مع سيسي لتحديد الوقت.' : 'We used 12 noon. Your type, authority and profile can change with the real time. Ask your family or check your certificate, or book a reading with Cici to find it.'}</Txt>
          <Pressable onPress={() => Linking.openURL('https://humanbydesign.global/#book')} accessibilityRole="link" hitSlop={6}>
            <Txt v="small" color={C.red} style={{ textDecorationLine: 'underline' }}>{lang === 'ar' ? 'احجز قراءة مع سيسي' : 'Book a reading with Cici'}</Txt>
          </Pressable>
        </View>
      ) : null}
      <View style={{ flexDirection: row, flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
        {([
          [chart.profile, 'profile', true],
          [L.auth(chart.authority), 'authority', false],
          [L.def(chart.definition), 'definition', false],
        ] as const).map(([txt, topic, red]) => (
          <Pressable key={topic} onPress={() => openTopic(topic, who)} accessibilityRole="button" hitSlop={6} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
            <Pill text={txt} red={red} />
          </Pressable>
        ))}
      </View>
      <Txt style={{ marginTop: 6 }}>{c.types[chart.type].summary}</Txt>
    </View>
  );
}

export function ChartBody({ chart, who = 'me', name, locked }: { chart: Chart; who?: string; name?: string; locked?: boolean }) {
  const { t } = useApp();
  const { row } = useDir();
  const { width } = useWindowDimensions();

  return (
    <View>
      <View style={{ alignItems: 'center', marginTop: 28 }}>
        <ChartWithColumns chart={chart} width={Math.min(width - 48, 460)} locked={locked} lockName={who === 'me' ? undefined : name} />
        <View style={{ flexDirection: row, gap: 16, marginTop: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Legend color={C.red} text={t.legendDes} />
          <Legend color={C.ink} text={t.legendPer} />
        </View>
        <Txt v="small" center color={C.muted} style={{ marginTop: 8, paddingHorizontal: 24 }}>{locked ? t.tapChartFree : t.tapChart}</Txt>
      </View>

      <DesignMenu chart={chart} who={who} name={name} locked={locked} />
      {locked && who === 'me' ? <View style={{ marginTop: 24 }}><ReadingLock kind="full" /></View> : null}
    </View>
  );
}

/** A quiet one-line link where the locked columns would be. */
function ColumnsLink() {
  const { lang } = useApp();
  return (
    <Pressable onPress={() => router.push({ pathname: '/paywall', params: { from: 'columns' } })} accessibilityRole="button" hitSlop={8} style={{ marginTop: 12, paddingVertical: 8 }}>
      <Txt v="small" center color={C.red} style={{ textDecorationLine: 'underline' }}>
        {lang === 'ar' ? 'افتح العمودين الأحمر والأسود (26 تفعيلًا كوكبيًا)' : 'See the red and black columns (your 26 planetary activations)'}
      </Txt>
    </Pressable>
  );
}

const GLY = ['☉', '⊕', '☊', '☋', '☽', '☿', '♀', '♂', '♃', '♄', '♅', '♆', '♇'];

/** Bodygraph with the Design (red) and Personality (black) activations beside it, like a printed chart. */
export function ChartWithColumns({ chart, width, locked, lockName }: { chart: Chart; width: number; locked?: boolean; lockName?: string }) {
  const { t, c } = useApp();
  const [pick, setPick] = useState<Pick | null>(null);
  const colW = Math.max(52, Math.round(width * 0.16));
  const bgW = width - colW * 2 - 8;
  const planets = c.planets as Record<string, { name: string }>;
  const col = (side: 'design' | 'personality') => {
    const color = side === 'design' ? C.red : C.ink;
    return (
      <View style={{ width: colW, paddingTop: 2 }}>
        {chart[side].map((a, i) => (
          <Pressable
            key={a.planet}
            onPress={() => setPick({ kind: 'row', side, act: a })}
            accessibilityRole="button"
            accessibilityLabel={`${planets[a.planet]?.name ?? a.planet} ${a.gate}.${a.line}`}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: (bgW * 852) / 500 / 14.2, borderBottomWidth: i < 12 ? 1 : 0, borderColor: C.line, paddingHorizontal: 2 }}
          >
            <Text style={{ fontSize: 12, lineHeight: 15, color, width: 16, textAlign: 'center' }}>{GLY[i] + '\uFE0E'}</Text>
            <Text style={{ fontFamily: F.sansMedium, fontSize: 12.5, color, writingDirection: 'ltr' }}>{`${a.gate}.${a.line}`}</Text>
          </Pressable>
        ))}
      </View>
    );
  };
  const label = (side: 'design' | 'personality') => (
    <Pressable onPress={() => setPick({ kind: 'side', side })} hitSlop={10} accessibilityRole="button">
      <Text style={{ fontFamily: F.sansMedium, fontSize: 11, letterSpacing: 0.4, color: side === 'design' ? C.red : C.ink, textDecorationLine: 'underline', textDecorationStyle: 'dotted' }}>
        {side === 'design' ? t.design : t.personality}
      </Text>
    </Pressable>
  );
  if (locked) {
    return (
      <View style={{ width, alignItems: 'center' }}>
        <Bodygraph chart={chart} width={Math.round(width * 0.78)} onPick={setPick} />
        <ColumnsLink />
        <ExplainSheet chart={chart} pick={pick} onClose={() => setPick(null)} locked lockName={lockName} />
      </View>
    );
  }
  return (
    <View style={{ direction: 'ltr', width }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6, paddingHorizontal: 2 }}>
        {label('design')}
        {label('personality')}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 4 }}>
        {col('design')}
        <Bodygraph chart={chart} width={bgW} onPick={setPick} />
        {col('personality')}
      </View>
      <ExplainSheet chart={chart} pick={pick} onClose={() => setPick(null)} />
    </View>
  );
}

function Legend({ color, text }: { color: string; text: string }) {
  const { row } = useDir();
  return (
    <View style={{ flexDirection: row, alignItems: 'center', gap: 6 }}>
      <View style={{ width: 18, height: 5, borderRadius: 3, backgroundColor: color }} />
      <Txt v="small" style={{ fontSize: 12 }}>{text}</Txt>
    </View>
  );
}
