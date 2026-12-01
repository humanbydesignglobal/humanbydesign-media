// A channel, read for THIS person first (Cici, 1 Dec 2026: explain in relevance to the person).
// part="personal": "In your chart" (defined with which planets, hanging, or not carried; which
// centres it defines for them; how to use it with their type). part="top" / "bottom": the
// general sections, shown under "About this channel".
import React from 'react';
import { View } from 'react-native';
import { CHANNEL_GUIDE, CIRCUIT_TEXT, ENERGY_TEXT, channelEnergy } from '../content/channel-guide';
import { TYPE_USE } from '../content/type-use';
import { CHANNELS_DEEP } from '../content/channels-deep';
import { GATE_CENTRE, type Chart } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { useLabels } from './ChartView';
import { Txt } from './ui';
import { ReadingLock } from './Lock';
import { TAB_LABELS, Tabs } from './Tabs';

const X = {
  en: {
    yours: 'In your chart', about: 'About this channel',
    what: 'What it is', gift: 'Gift', watch: 'Watch for', energy: 'Kind of energy', circuit: 'Circuit', together: 'With other people', try: 'Try this',
    defined: (a: string, b: string) => `This channel is defined in your chart: ${a} and ${b}. It works the same way every day, a consistent part of how you operate.`,
    links: (c1: string, c2: string) => `It connects your ${c1} and ${c2}.`,
    only: (c: string) => `It is the only channel defining your ${c}, so without it that centre would be open.`,
    hanging: (have: string, miss: number) => `You have ${have}, but not gate ${miss}. This is a hanging gate: the channel lights up when you are with someone who has gate ${miss}, or when a transit brings it. You may feel drawn to people who carry it, and with them you feel this energy steadily.`,
    none: 'You don\'t carry either gate of this channel. You meet it through people who have it.',
    noneOpen: (list: string) => `Around them it can light up your open ${list} for a while. Enjoy it, and remember it is theirs.`,
    use: (t: string) => `Using it as a ${t}:`,
    gate: (g: number, who: string) => `gate ${g} (${who})`,
  },
  ar: {
    yours: 'بخريطتك', about: 'عن هالـ channel',
    what: 'شو هيّي', gift: 'الهديّة', watch: 'انتبه لـ', energy: 'نوع الطاقة', circuit: 'الدايرة', together: 'مع الناس', try: 'جرّب',
    defined: (a: string, b: string) => `هالـ channel ملوّنة بخريطتك: ${a} و${b}. بتشتغل بنفس الطريقة كل يوم، جزء ثابت من طريقة شغلك.`,
    links: (c1: string, c2: string) => `بتربط الـ ${c1} والـ ${c2} عندك.`,
    only: (c: string) => `هيّي الـ channel الوحيدة اللي ملوّنة الـ ${c} عندك، فمن دونها كان هالمركز مفتوح.`,
    hanging: (have: string, miss: number) => `عندك ${have}، بس ما عندك الـ gate ${miss}. هيدي hanging gate: الـ channel بتضوي لما تكون مع حدا عندو الـ gate ${miss}، أو لما يجيبها transit. يمكن تحسّ حالك منجذب لناس حاملينها، ومعهم بتحسّ هالطاقة بثبات.`,
    none: 'ما عندك ولا gate من هالـ channel. بتلتقيها عبر ناس عندهم ياها.',
    noneOpen: (list: string) => `حدّهم ممكن تضوي الـ ${list} المفتوح عندك لفترة. استمتع فيها، وتذكّر إنها إلهم.`,
    use: (t: string) => `كيف تستعملها كـ ${t}:`,
    gate: (g: number, who: string) => `الـ gate ${g} (${who})`,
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

export function ChannelMore({ id, part, chart, locked, lockName }: { id: string; part?: 'personal'; chart?: Chart | null; locked?: boolean; lockName?: string }) {
  const { lang, c } = useApp();
  const L = useLabels();
  const x = X[lang];
  const g = CHANNEL_GUIDE[id]?.[lang];
  const e = ENERGY_TEXT[lang][channelEnergy(id)];
  const circ = (c.circuitOf as Record<string, string>)[id];
  const planets = c.planets as Record<string, { name: string }>;

  let personal: React.ReactNode = null;
  if (chart) {
    const [a, b] = id.split('-').map(Number);
    const who = (gate: number) => [
      ...chart.personality.filter((v) => v.gate === gate).map((v) => `${planets[v.planet]?.name ?? v.planet} Personality ${gate}.${v.line}`),
      ...chart.design.filter((v) => v.gate === gate).map((v) => `${planets[v.planet]?.name ?? v.planet} Design ${gate}.${v.line}`),
    ].join(lang === 'ar' ? '، ' : ', ');
    const hasA = chart.gates.includes(a), hasB = chart.gates.includes(b);
    const ca = GATE_CENTRE[a], cb = GATE_CENTRE[b];
    const onlyDefines = [ca, cb].filter((ce) => chart.channels.filter((ch) => ch.key !== id && (ch.from === ce || ch.to === ce)).length === 0);
    const openOnes = [ca, cb].filter((ce) => !chart.defined[ce]).map((ce) => L.centre(ce)).join(lang === 'ar' ? ' والـ ' : ' and ');
    personal = (
      <View style={{ gap: 10 }}>
        {hasA && hasB ? (
          <>
            <Txt v="medium">{x.defined(x.gate(a, who(a)), x.gate(b, who(b)))}</Txt>
            <Txt>{x.links(L.centre(ca), L.centre(cb))}</Txt>
            {onlyDefines.map((ce) => <Txt key={ce}>{x.only(L.centre(ce))}</Txt>)}
            <Txt>{`${x.use(L.type(chart.type).name)} ${TYPE_USE[lang][chart.type]}`}</Txt>
          </>
        ) : hasA || hasB ? (
          <Txt v="medium">{x.hanging(x.gate(hasA ? a : b, who(hasA ? a : b)), hasA ? b : a)}</Txt>
        ) : (
          <>
            <Txt v="medium">{x.none}</Txt>
            {openOnes ? <Txt>{x.noneOpen(openOnes)}</Txt> : null}
          </>
        )}
      </View>
    );
  }
  if (part === 'personal') return <>{personal}</>;

  const deep = CHANNELS_DEEP[lang][id];
  const [a, b] = id.split('-').map(Number);
  const T = TAB_LABELS[lang];
  const meaning = (
    <View>
      <Txt v="small" color={C.muted}>{`${L.centre(GATE_CENTRE[a])} \u2194 ${L.centre(GATE_CENTRE[b])}`}</Txt>
      <Txt style={{ marginTop: 6 }}>{L.channel(id)?.text}</Txt>
      <Txt style={{ marginTop: 8 }}>{g?.about}</Txt>
      <Block h={`${x.energy}: ${e.name}`} body={e.text} />
      {circ ? <Block h={x.circuit} body={CIRCUIT_TEXT[lang][circ]} /> : null}
    </View>
  );
  const life = (
    <View>
      <Txt>{deep?.life}</Txt>
      <Block h={x.gift} body={deep?.gift} />
      <Block h={x.watch} body={deep?.watch} />
      <Block h={x.together} body={g?.together} />
      <Block h={x.try} body={g?.try} italic />
    </View>
  );
  return (
    <Tabs
      initial={locked && chart ? 'meaning' : undefined}
      tabs={[
        { key: 'you', label: T.you, node: personal && locked ? <ReadingLock kind={lockName ? 'other' : 'mine'} name={lockName} /> : personal },
        { key: 'meaning', label: T.meaning, node: meaning },
        { key: 'life', label: T.life, node: locked && chart ? <ReadingLock kind={lockName ? 'other' : 'mine'} name={lockName} /> : life },
      ]}
    />
  );
}
