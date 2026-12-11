// Under the bodygraph: a short menu of chapters instead of one long scroll (Cici, 1 Dec 2026).
// Each row opens its own page (src/app/reading/[topic].tsx) with prev / next between chapters.
import { router, type Href } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';
import { CENTRES, type Chart } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { useLabels } from './ChartView';
import { Txt, useDir } from './ui';
import { TERM_NOTES } from '../content/genz';

export const TOPICS = ['type', 'authority', 'profile', 'definition', 'centres', 'channels', 'gates'] as const;
export type Topic = (typeof TOPICS)[number];

export const TOPIC_LABELS = {
  en: { type: 'Type & strategy', authority: 'Authority', profile: 'Profile', definition: 'Definition', centres: 'Centres', channels: 'Channels', gates: 'Planets & gates', menu: 'Your design, chapter by chapter', menuOther: (n: string) => `${n}'s design, chapter by chapter`, prev: 'Previous', next: 'Next', defined: (n: number) => `${n} defined · ${9 - n} open`, count: (n: number) => `${n}` },
  ar: { type: 'النوع والاستراتيجية', authority: 'السلطة الداخلية (Authority)', profile: 'البروفايل (Profile)', definition: 'التعريف (Definition)', centres: 'المراكز', channels: 'القنوات (Channels)', gates: 'الكواكب والبوابات (Gates)', menu: 'تصميمك، فصلًا بفصل', menuOther: (n: string) => `تصميم ${n}، فصلًا بفصل`, prev: 'السابق', next: 'التالي', defined: (n: number) => `${n} مُحدَّدة · ${9 - n} مفتوحة`, count: (n: number) => `${n}` },
};

export const openTopic = (topic: Topic, who: string, replace?: boolean) => {
  const href = `/reading/${topic}?who=${encodeURIComponent(who)}` as Href;
  if (replace) router.replace(href); else router.push(href);
};

export function DesignMenu({ chart, who, name, locked }: { chart: Chart; who: string; name?: string; locked?: boolean }) {
  const { lang } = useApp();
  const L = useLabels();
  const { row } = useDir();
  const x = TOPIC_LABELS[lang];
  const nDef = CENTRES.filter((k) => chart.defined[k]).length;
  const value: Record<Topic, string> = {
    type: `${L.type(chart.type).name} · ${L.type(chart.type).strategy}`,
    authority: L.auth(chart.authority),
    profile: chart.profile,
    definition: L.def(chart.definition),
    centres: x.defined(nDef),
    channels: x.count(chart.channels.length),
    gates: x.count(chart.gates.length),
  };
  return (
    <View style={{ marginTop: 30 }}>
      <Txt v="label">{who === 'me' ? x.menu : x.menuOther(name ?? '')}</Txt>
      <View style={{ marginTop: 10, borderTopWidth: 1, borderColor: C.line }}>
        {TOPICS.map((k) => (
          <Pressable
            key={k}
            onPress={() => openTopic(k, who)}
            accessibilityRole="button"
            style={({ pressed }) => ({ flexDirection: row, alignItems: 'center', gap: 12, paddingVertical: 16, borderBottomWidth: 1, borderColor: C.line, opacity: pressed ? 0.7 : 1 })}
          >
            <View style={{ flex: 1, gap: 2 }}>
              <Txt v="medium">{x[k]}</Txt>
              <Txt v="small" color={C.muted}>{value[k]}</Txt>
              <Txt v="small" color={C.muted} style={{ fontStyle: 'italic' }}>{TERM_NOTES[k][lang]}</Txt>
            </View>
            {locked && k === 'gates' ? <Txt v="small" color={C.red}>Silver</Txt> : null}
            <Txt v="medium" color={C.red}>{row === 'row' ? '›' : '‹'}</Txt>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
