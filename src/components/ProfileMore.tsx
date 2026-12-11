// A profile, read for THIS person first (Cici, 1 Dec 2026: explain in relevance to the person).
// If it is their profile: where each number comes from in their chart (Personality Sun and
// Design Sun, with the gate), how they live each line, their life angle, and how their type and
// profile work together. Then "About this profile": the general text, work, love, living it, try.
import React from 'react';
import { View } from 'react-native';
import { LINES_DEEP } from '../content/deep';
import { ANGLE_TEXT, PROFILE_ANGLE, PROFILES_DEEP } from '../content/profiles-deep';
import type { Chart, TypeId } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { useLabels } from './ChartView';
import { Txt } from './ui';
import { ReadingLock } from './Lock';
import { TAB_LABELS, Tabs } from './Tabs';

const SOCIAL = ['4', '5', '2', '6', '3', '1'];

const X = {
  en: {
    yours: 'In your chart', about: 'About this profile',
    angle: 'Life angle', conscious: 'Conscious', unconscious: 'Unconscious', line: 'Line', work: 'Work and purpose', love: 'Love and friendship', live: 'Living it well', try: 'Try this',
    first: (n: string, g: number, name: string) => `Your first number, ${n}, comes from your Personality (black) Sun in gate ${g}, ${name}. You consciously live your core theme the line ${n} way.`,
    second: (n: string, g: number, name: string) => `Your second number, ${n}, comes from your Design (red) Sun in gate ${g}, ${name}. Your body lives this theme the line ${n} way, often before you notice it.`,
    angleYou: (a: string) => `Your life angle: ${a}.`,
    typeLine: (t: string, n: string, s: string) => `As a ${t} with a line ${n}: ${s}`,
    what: {
      Generator: 'the things you respond to',
      'Manifesting Generator': 'the things you respond to',
      Projector: 'the invitations you wait for',
      Manifestor: 'the moves you initiate',
      Reflector: 'the right places and people',
    } as Record<TypeId, string>,
    how: {
      '1': 'feel right once you have done your research.',
      '2': 'often come when someone calls out a talent you take for granted.',
      '3': 'become clear by trying things and seeing what works.',
      '4': 'often come through people who already know you.',
      '5': 'often come from strangers who see you as the one who can fix things.',
      '6': 'change across your three life phases, from trying, to observing, to leading by example.',
    } as Record<string, string>,
  },
  ar: {
    yours: 'في خريطتك', about: 'عن هذا البروفايل',
    angle: 'زاوية الحياة', conscious: 'واعٍ', unconscious: 'لاواعٍ', line: 'خط', work: 'العمل والهدف', love: 'الحب والصداقة', live: 'كيف تعيشه جيدًا', try: 'جرّب',
    first: (n: string, g: number, name: string) => `رقمك الأول، ${n}، يأتي من شمس الشخصية الواعية (Personality، بالأسود) في البوابة ${g}، ${name}. تعيش موضوعك الأساسي بوعي على طريقة الخط ${n}.`,
    second: (n: string, g: number, name: string) => `رقمك الثاني، ${n}، يأتي من شمس التصميم اللاواعي (Design، بالأحمر) في البوابة ${g}، ${name}. يعيش جسدك هذا الموضوع على طريقة الخط ${n}، غالبًا قبل أن تنتبه.`,
    angleYou: (a: string) => `زاوية حياتك: ${a}.`,
    typeLine: (t: string, n: string, s: string) => `بوصفك ${t} مع الخط ${n}: ${s}`,
    what: {
      Generator: 'الشغلات اللي بتجاوب عليها',
      'Manifesting Generator': 'الشغلات اللي بتجاوب عليها',
      Projector: 'الدعوات اللي بتستنّاها',
      Manifestor: 'الخطوات اللي بتبلّشها',
      Reflector: 'المطارح والناس الصح',
    } as Record<TypeId, string>,
    how: {
      '1': 'تشعر أنها صحيحة بعد أن تُنهي بحثك.',
      '2': 'تأتي غالبًا حين ينادي أحدهم موهبة تراها أنت عادية.',
      '3': 'تتّضح حين تجرّب وترى ما ينجح.',
      '4': 'تأتي غالبًا عبر أشخاص يعرفونك أصلًا.',
      '5': 'تأتي غالبًا من غرباء يرونك الشخص الذي يُصلح الأمور.',
      '6': 'تتغيّر عبر مراحل حياتك الثلاث: من التجربة، إلى المراقبة، إلى أن تصبح مثالًا.',
    } as Record<string, string>,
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

export function ProfileMore({ id, chart, locked, lockName }: { id: string; chart?: Chart | null; locked?: boolean; lockName?: string }) {
  const { lang, c } = useApp();
  const L = useLabels();
  const x = X[lang];
  const d = PROFILES_DEEP[lang][id];
  const angle = PROFILE_ANGLE[id] ? ANGLE_TEXT[lang][PROFILE_ANGLE[id]] : null;
  const general = (c.profiles as Record<string, string>)[id];

  let personal: React.ReactNode = null;
  if (chart && chart.profile === id) {
    const [n1, n2] = id.split('/');
    const pSun = chart.personality.find((a) => a.planet === 'Sun');
    const dSun = chart.design.find((a) => a.planet === 'Sun');
    const social = SOCIAL.find((n) => n === n1 || n === n2) ?? n2;
    const what = x.what[chart.type];
    personal = (
      <View style={{ gap: 10 }}>
        {pSun ? <Txt>{`${x.first(n1, pSun.gate, L.gate(pSun.gate)?.name ?? '')} ${LINES_DEEP[lang][n1]?.conscious ?? ''}`}</Txt> : null}
        {dSun ? <Txt>{`${x.second(n2, dSun.gate, L.gate(dSun.gate)?.name ?? '')} ${LINES_DEEP[lang][n2]?.unconscious ?? ''}`}</Txt> : null}
        {angle ? <Txt>{x.angleYou(angle.name)}</Txt> : null}
        <Txt v="medium">{x.typeLine(L.type(chart.type).name, social, `${what.charAt(0).toUpperCase() + what.slice(1)} ${x.how[social]}`)}</Txt>
      </View>
    );
  }

  const [n1, n2] = id.split('/');
  const lines = c.lines as Record<string, { name: string }>;
  const T = TAB_LABELS[lang];
  const meaning = (
    <View>
      {general ? <Txt>{general}</Txt> : null}
      {angle ? <Block h={`${x.angle}: ${angle.name}`} body={angle.text} /> : null}
      {([[n1, 'conscious'], [n2, 'unconscious']] as const).map(([n, side]) => (
        <View key={side} style={{ gap: 4, marginTop: 12 }}>
          <Txt v="label" color={side === 'conscious' ? C.ink : C.red}>{`${side === 'conscious' ? x.conscious : x.unconscious} · ${x.line} ${n} · ${lines[n]?.name ?? ''}`}</Txt>
          <Txt>{`${LINES_DEEP[lang][n]?.core ?? ''} ${LINES_DEEP[lang][n]?.gift ?? ''}`}</Txt>
        </View>
      ))}
    </View>
  );
  const life = (
    <View>
      <Txt v="label" color={C.red}>{x.work}</Txt>
      <Txt style={{ marginTop: 4 }}>{d?.work}</Txt>
      <Block h={x.love} body={d?.love} />
      <Block h={x.live} body={d?.live} />
      <Block h={x.try} body={d?.try} italic />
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
