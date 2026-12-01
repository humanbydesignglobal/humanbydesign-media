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
import { CENTRE_GATES, type Activation, type Chart, type TypeId } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { useLabels } from './ChartView';
import { Txt } from './ui';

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
    typeHint: {
      Generator: 'Let this energy respond to what life brings you, and check your gut before you commit it.',
      'Manifesting Generator': 'Respond first, then let the people around you know before you move fast with it.',
      Projector: 'Share it where you are recognised and invited. That is where people value it most.',
      Manifestor: 'Tell the people it affects before you act on it, so it can move freely.',
      Reflector: 'Notice how it shows up with different people and in different places, and give big decisions about it a full lunar cycle.',
    } as Record<TypeId, string>,
    notActive: (c: string, def: boolean) => `You don't carry this gate. It sits in your ${c}, which is ${def ? 'defined' : 'open'} in your chart.`,
    partnerYou: (p: number, name: string) => `You do carry gate ${p}, its partner in the ${name} channel. So people who have this gate complete that channel for you, and you may feel a real pull towards them.`,
    meet: 'You meet this energy through other people and the daily transits, so notice who brings it into your life.',
    general: 'About this gate', life: 'How it can show up', gift: 'Gift', shadow: 'Shadow', try: 'Try this',
    iching: 'I Ching root',
  },
  ar: {
    yours: 'بخريطتك', notYoursH: 'بخريطتك',
    act: (side: Side, p: string, line: number) => `${p} بالـ ${side === 'design' ? 'Design (الأحمر، اللاواعي)' : 'Personality (الأسود، الواعي)'} عندك موجود بهالـ gate، الخط ${line}.`,
    sunCore: 'هيدا من أقوى المواضيع عندك: الشمس بتحمل تقريباً 70% من بصمتك.',
    lineIs: (n: number, name: string) => `الخط ${n}، ${name}:`,
    inDefined: (c: string) => `موجودة بالـ ${c} عندك، وهوّي ملوّن بخريطتك، فهالموضوع إلو مخرج ثابت وبتعتمد عليه فيك.`,
    inOpen: (c: string, n: number) => (n > 1
      ? `موجودة بالـ ${c} عندك، وهوّي مفتوح بخريطتك. هيّي وحدة من ${n} gates حاملهم هونيك: خيطان ثابتة بمركز بتاخد فيه عادةً طاقة الناس.`
      : `موجودة بالـ ${c} عندك، وهوّي مفتوح بخريطتك. هالـ gate هيّي الخيط الثابت الوحيد إلك هونيك: باقي المركز بتاخده من الناس.`),
    full: (p: number, name: string) => `مع الـ gate ${p} تبعك، بتكمّل channel الـ ${name}. هيدا جزء ملوّن وثابت من طريقة شغلك.`,
    hanging: (p: number, name: string) => `ما عندك الـ gate ${p}. لما تكون مع حدا عندو ياها، أو لما يجيبها transit، channel الـ ${name} بتشتغل بيناتكن. يمكن تحسّ حالك منجذب لناس حاملينها.`,
    useIt: 'كيف تستعملها كـ',
    typeHint: {
      Generator: 'خلّي هالطاقة تجاوب عاللي بتجيبلك ياه الحياة، واسأل بطنك قبل ما تلتزم فيها.',
      'Manifesting Generator': 'جاوب أوّل، وبعدين خبّر الناس اللي حواليك قبل ما تتحرّك فيها بسرعة.',
      Projector: 'شاركها وين بيعترفوا فيك وبيعزموك. هونيك الناس بيقدّروها أكتر.',
      Manifestor: 'خبّر الناس اللي بتأثّر عليهم قبل ما تتصرّف فيها، لحتى تمشي بحرّية.',
      Reflector: 'انتبه كيف بتبيّن مع ناس مختلفين وبمطارح مختلفة، وعطي القرارات الكبيرة فيها دورة قمر كاملة.',
    } as Record<TypeId, string>,
    notActive: (c: string, def: boolean) => `ما عندك هالـ gate. موجودة بالـ ${c} عندك، وهوّي ${def ? 'ملوّن' : 'مفتوح'} بخريطتك.`,
    partnerYou: (p: number, name: string) => `بس عندك الـ gate ${p}، شريكتها بـ channel الـ ${name}. يعني الناس اللي عندهم هالـ gate بيكمّلولك هالـ channel، ويمكن تحسّ بجذبة حقيقيّة صوبهم.`,
    meet: 'بتلتقي هالطاقة عبر ناس تانيين وعبر الـ transits اليوميّة، فانتبه مين بيجيبها لحياتك.',
    general: 'عن هالـ gate', life: 'كيف ممكن تبيّن', gift: 'الهديّة', shadow: 'الظلّ', try: 'جرّب',
    iching: 'أصلها بالـ I Ching',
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

export function GateDetail({ gate, chart, skipLead, onChannel, skipActs }: { gate: number; chart?: Chart | null; skipLead?: boolean; onChannel?: (key: string) => void; skipActs?: boolean }) {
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
          <Txt v="label" color={C.red}>{x.yours}</Txt>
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
          <Txt>{`${x.useIt} ${L.type(chart.type).name}: ${x.typeHint[chart.type]}`}</Txt>
        </View>
      );
    } else {
      const carried = partners.filter((p) => has(p.partner));
      personal = (
        <View style={{ gap: 10, marginTop: 4 }}>
          <Txt v="label" color={C.red}>{x.notYoursH}</Txt>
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

  return (
    <View>
      {personal}
      <View style={{ marginTop: personal ? 18 : 0 }}>
        {personal ? <Txt v="label" color={C.red}>{x.general}</Txt> : null}
        {guide ? <Txt v="small" color={C.muted} style={{ marginTop: 4 }}>{`${x.iching}: ${guide.iching[lang]}`}</Txt> : null}
        {!skipLead ? <Txt style={{ marginTop: 6 }}>{L.gate(gate)?.text}</Txt> : null}
        <Txt style={{ marginTop: 6 }}>{text?.about}</Txt>
        <Block h={x.life} body={text?.life} />
        <Block h={x.gift} body={deep?.gift} />
        <Block h={x.shadow} body={deep?.shadow} />
        {!personal ? (
          <View style={{ gap: 6, marginTop: 12 }}>
            {partners.map((p) => (
              <Pressable key={p.key} disabled={!onChannel} onPress={() => onChannel?.(p.key)}>
                <Txt v="medium" color={onChannel ? C.red : undefined}>{`${chName(p.key, p.name)} ‪${p.key}‬`}</Txt>
              </Pressable>
            ))}
          </View>
        ) : null}
        <Block h={x.try} body={text?.try} italic />
      </View>
    </View>
  );
}
