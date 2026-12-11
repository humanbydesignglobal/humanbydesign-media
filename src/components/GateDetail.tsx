// One gate, read for THIS person (Cici, 1 Dec 2026: "dont explain the gates in general.
// explain in relevance to the person and their chart"). With a chart, it opens with
// "In your chart": which planets and lines activate it (and what that means on the black
// or red side), whether its centre is defined or open for them, whether they complete its
// channel or are waiting for the other half, and how to use it with their type.
// The general description of the gate follows, shorter. Without a chart, it is general.
import React from 'react';
import { Pressable, View } from 'react-native';
import { GATE_GUIDE, gateCentre, gatePartners } from '../content/gate-guide';
import { GATES_DEEP } from '../content/gates-deep';
import { PLANETS_DEEP } from '../content/planets-deep';
import { TYPE_USE } from '../content/type-use';
import { CENTRE_GATES, type Activation, type Chart } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { useLabels } from './ChartView';
import { Txt } from './ui';
import { ReadingLock } from './Lock';
import { TAB_LABELS, Tabs, type TabDef } from './Tabs';

type Side = 'personality' | 'design';

const X = {
  en: {
    yours: 'In your chart', notYoursH: 'In your chart',
    act: (side: Side, p: string, line: number) => `Your ${side === 'design' ? 'Design (red, unconscious)' : 'Personality (black, conscious)'} ${p} is in this gate, line ${line}.`,
    sunCore: 'This is one of your strongest themes: the Sun carries about 70% of your imprint.',
    lineIs: (n: number, name: string) => `Line ${n}, ${name}:`,
    inDefined: (c: string) => `It sits in your ${c}, which is defined in your chart, so this theme has a steady, reliable outlet in you.`,
    inOpen: (c: string, n: number) => (n > 1
      ? `It sits in your ${c}, which is open in your chart. It is one of ${n} gates you carry there: consistent threads in a centre where you otherwise take in other people's energy.`
      : `It sits in your ${c}, which is open in your chart. This gate is your one consistent thread there: the rest of that centre you take in from other people.`),
    full: (p: number, name: string) => `With your gate ${p}, it completes the ${name} channel. This is a defined, consistent part of how you work.`,
    hanging: (p: number, name: string) => `You don't have gate ${p}. When you are with someone who does, or when a transit brings it, the ${name} channel switches on between you. You may feel drawn to people who carry it.`,
    useIt: 'Using it as a',
    notActive: (c: string, def: boolean) => `You don't carry this gate. It sits in your ${c}, which is ${def ? 'defined' : 'open'} in your chart.`,
    partnerYou: (p: number, name: string) => `You do carry gate ${p}, its partner in the ${name} channel. So people who have this gate complete that channel for you, and you may feel a real pull towards them.`,
    meet: 'You meet this energy through other people and the daily transits, so notice who brings it into your life.',
    general: 'About this gate', life: 'How it can show up', gift: 'Gift', shadow: 'Shadow', try: 'Try this',
    iching: 'I Ching root',
  },
  ar: {
    yours: 'في خريطتك', notYoursH: 'في خريطتك',
    act: (side: Side, p: string, line: number) => `${p} في ${side === 'design' ? 'تصميمك اللاواعي (Design، بالأحمر)' : 'شخصيتك الواعية (Personality، بالأسود)'} يقع في هذه البوابة، الخط ${line}.`,
    sunCore: 'هذا من أقوى مواضيعك: تحمل الشمس نحو 70% من بصمتك.',
    lineIs: (n: number, name: string) => `الخط ${n}، ${name}:`,
    inDefined: (c: string) => `تقع في ${c} لديك، وهو مُحدَّد في خريطتك، فلهذا الموضوع مخرج ثابت يمكن الاعتماد عليه فيك.`,
    inOpen: (c: string, n: number) => (n > 1
      ? `تقع في ${c} لديك، وهو مفتوح في خريطتك. إنها واحدة من ${n} بوابات تحملها هناك: خيوط ثابتة في مركز تستقبل فيه عادة طاقة الآخرين.`
      : `تقع في ${c} لديك، وهو مفتوح في خريطتك. هذه البوابة هي خيطك الثابت الوحيد هناك، وبقية المركز تستقبلها من الآخرين.`),
    full: (p: number, name: string) => `مع بوابتك ${p}، تكتمل قناة ${name}. هذا جزء مُحدَّد وثابت من طريقتك.`,
    hanging: (p: number, name: string) => `لا توجد لديك البوابة ${p}. حين تكون مع شخص يحملها، أو حين يجلبها عبور كوكبي، تعمل قناة ${name} بينكما. وقد تجد نفسك منجذبًا إلى من يحملونها.`,
    useIt: 'كيف تستعملها بوصفك',
    notActive: (c: string, def: boolean) => `لا توجد لديك هذه البوابة. تقع في ${c} لديك، وهو ${def ? 'مُحدَّد' : 'مفتوح'} في خريطتك.`,
    partnerYou: (p: number, name: string) => `لكن لديك البوابة ${p}، شريكتها في قناة ${name}. أي أن من يحملون هذه البوابة يُكملون لك هذه القناة، وقد تشعر بانجذاب حقيقي نحوهم.`,
    meet: 'تلتقي هذه الطاقة عبر أشخاص آخرين وعبر حركة الكواكب اليومية، فانتبه إلى من يجلبها إلى حياتك.',
    general: 'عن هذه البوابة', life: 'كيف قد تظهر', gift: 'الهبة', shadow: 'الظل', try: 'جرّب',
    iching: 'أصلها في كتاب التغيّرات (I Ching)',
  },
};

function Block({ h, body, italic }: { h: string; body?: string; italic?: boolean }) {
  if (!body) return null;
  return (
    <View style={{ gap: 4, marginTop: 12 }}>
      <Txt v="label" color={C.red}>{h}</Txt>
      <Txt v={italic ? 'italic' : undefined}>{body}</Txt>
    </View>
  );
}

export function GateDetail({ gate, chart, skipLead, onChannel, skipActs, lead, initial, locked, lockName }: { gate: number; chart?: Chart | null; skipLead?: boolean; onChannel?: (key: string) => void; skipActs?: boolean; lead?: TabDef; initial?: string; locked?: boolean; lockName?: string }) {
  const { lang, c } = useApp();
  const L = useLabels();
  const x = X[lang];
  const guide = GATE_GUIDE[gate];
  const text = guide?.[lang];
  const deep = GATES_DEEP[lang][String(gate)];
  const planets = c.planets as Record<string, { name: string }>;
  const lines = c.lines as Record<string, { name: string; text: string }>;
  const has = (g: number) => !!chart?.gates.includes(g);
  const mine = has(gate);
  const centre = gateCentre(gate);
  const partners = gatePartners(gate);
  const chName = (key: string, fallback: string) => L.channel(key)?.name ?? fallback;

  let personal: React.ReactNode = null;
  if (chart && centre) {
    const def = !!chart.defined[centre];
    const acts: { a: Activation; side: Side }[] = [
      ...chart.personality.filter((a) => a.gate === gate).map((a) => ({ a, side: 'personality' as const })),
      ...chart.design.filter((a) => a.gate === gate).map((a) => ({ a, side: 'design' as const })),
    ];
    if (mine) {
      const inCentre = CENTRE_GATES[centre].filter((g) => chart.gates.includes(g)).length;
      personal = (
        <View style={{ gap: 10, marginTop: 4 }}>
          {!skipActs && acts.map(({ a, side }) => (
            <View key={side + a.planet} style={{ gap: 4 }}>
              <Txt v="medium" color={side === 'design' ? C.red : C.ink}>{x.act(side, planets[a.planet]?.name ?? a.planet, a.line)}</Txt>
              <Txt v="small">{PLANETS_DEEP[lang][a.planet]?.[side]}{a.planet === 'Sun' ? ` ${x.sunCore}` : ''}</Txt>
              <Txt v="small">{`${x.lineIs(a.line, lines[String(a.line)]?.name ?? '')} ${lines[String(a.line)]?.text ?? ''}`}</Txt>
            </View>
          ))}
          <Txt>{def ? x.inDefined(L.centre(centre)) : x.inOpen(L.centre(centre), inCentre)}</Txt>
          {partners.map((p) => (
            <Pressable key={p.key} disabled={!onChannel} onPress={() => onChannel?.(p.key)}>
              <Txt color={onChannel ? C.red : undefined}>{has(p.partner) ? x.full(p.partner, `${chName(p.key, p.name)} ‪${p.key}‬`) : x.hanging(p.partner, `${chName(p.key, p.name)} ‪${p.key}‬`)}</Txt>
            </Pressable>
          ))}
          <Txt>{`${x.useIt} ${L.type(chart.type).name}: ${TYPE_USE[lang][chart.type]}`}</Txt>
        </View>
      );
    } else {
      const carried = partners.filter((p) => has(p.partner));
      personal = (
        <View style={{ gap: 10, marginTop: 4 }}>
          <Txt>{x.notActive(L.centre(centre), def)}</Txt>
          {carried.map((p) => (
            <Pressable key={p.key} disabled={!onChannel} onPress={() => onChannel?.(p.key)}>
              <Txt color={onChannel ? C.red : undefined}>{x.partnerYou(p.partner, `${chName(p.key, p.name)} ‪${p.key}‬`)}</Txt>
            </Pressable>
          ))}
          <Txt>{x.meet}</Txt>
        </View>
      );
    }
  }

  const T = TAB_LABELS[lang];
  const meaning = (
    <View>
      {guide ? <Txt v="small" color={C.muted}>{`${x.iching}: ${guide.iching[lang]}`}</Txt> : null}
      {!skipLead ? <Txt style={{ marginTop: 6 }}>{L.gate(gate)?.text}</Txt> : null}
      <Txt style={{ marginTop: 6 }}>{text?.about}</Txt>
      {!personal ? (
        <View style={{ gap: 6, marginTop: 12 }}>
          {partners.map((p) => (
            <Pressable key={p.key} disabled={!onChannel} onPress={() => onChannel?.(p.key)}>
              <Txt v="medium" color={onChannel ? C.red : undefined}>{`${chName(p.key, p.name)} \u202A${p.key}\u202C`}</Txt>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
  const life = (
    <View>
      <Txt>{text?.life}</Txt>
      <Block h={x.gift} body={deep?.gift} />
      <Block h={x.shadow} body={deep?.shadow} />
      <Block h={x.try} body={text?.try} italic />
    </View>
  );
  return (
    <Tabs
      initial={locked && chart ? 'meaning' : initial}
      tabs={[
        ...(lead ? [lead] : []),
        { key: 'you', label: T.you, node: personal && locked ? <ReadingLock kind={lockName ? 'other' : 'mine'} name={lockName} /> : personal },
        { key: 'meaning', label: T.meaning, node: meaning },
        { key: 'life', label: T.life, node: locked && chart ? <ReadingLock kind={lockName ? 'other' : 'mine'} name={lockName} /> : life },
      ]}
    />
  );
}
