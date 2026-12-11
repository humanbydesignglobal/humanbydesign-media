// Tap anything on the bodygraph (a centre, a channel, a gate) or a row in the
// Design / Personality columns, and this sheet explains what it means in this chart.
import { GATE_LINES } from '../content/gate-lines';
import React from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { type Activation, type CentreId, type Chart } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { useLabels } from './ChartView';
import { GateDetail } from './GateDetail';
import { TAB_LABELS } from './Tabs';
import { ReadingLock } from './Lock';
import { CentreMore } from './CentreMore';
import { ChannelMore } from './ChannelMore';
import { PLANETS_DEEP } from '../content/planets-deep';
import { Txt, useDir } from './ui';

export type Pick =
  | { kind: 'centre'; id: CentreId }
  | { kind: 'channel'; a: number; b: number }
  | { kind: 'gate'; gate: number }
  | { kind: 'row'; side: 'design' | 'personality'; act: Activation }
  | { kind: 'side'; side: 'design' | 'personality' };

const X = {
  en: {
    centre: 'Centre', channel: 'Channel', gate: 'Gate', line: 'Line',
    definedHere: 'Defined (coloured) in this chart', openHere: 'Open (white) in this chart',
    whatItDoes: 'What it does', gift: 'Gift', shadow: 'Shadow', watch: 'Watch for', inLife: 'In life',
    trap: 'Where it can trip you', wise: 'What it can make you wise in', ask: 'Ask yourself',
    chOn: 'Defined in this chart: both gates are active, so this energy works the same way every day.',
    chHalf: (g: number) => `Only gate ${g} is active here, a "hanging gate". When you are with someone who has the other gate, the channel lights up between you.`,
    chOff: 'Not defined in this chart.',
    sits: (c: string) => `Sits in the ${c} centre.`,
    active: 'Active in this chart', notActive: 'Not active in this chart.',
    design: 'Design', personality: 'Personality',
    designTitle: 'Design (red)',
    designText: 'The red column is the Design: the sky about three months before birth, when the Sun was 88 degrees earlier. It is the unconscious side: what the body lives, and what other people often see in you before you do.',
    personalityTitle: 'Personality (black)',
    personalityText: 'The black column is the Personality: the sky at the moment of birth. It is the conscious side: what you know and recognise about yourself.',
    columns: 'Each row is a planet, with the gate and line it was in. Tap a row to see what it means.',
    planetIn: (p: string, side: string) => `${p} · ${side}`,
    close: 'Close',
  },
  ar: {
    centre: 'مركز', channel: 'قناة', gate: 'بوابة', line: 'خط',
    definedHere: 'مُحدَّد في هذه الخريطة (Defined)', openHere: 'مفتوح في هذه الخريطة (Open)',
    whatItDoes: 'ماذا يفعل', gift: 'الهبة', shadow: 'الظل', watch: 'انتبه إلى', inLife: 'في الحياة',
    trap: 'أين قد يُوقعك', wise: 'فيمَ قد يجعلك حكيمًا', ask: 'اسأل نفسك',
    chOn: 'مُحدَّدة في هذه الخريطة: البوابتان مفعّلتان، فتعمل هذه الطاقة بالطريقة نفسها كل يوم.',
    chHalf: (g: number) => `البوابة ${g} وحدها مفعّلة هنا، أي أنها «بوابة معلّقة» (Hanging Gate). حين تكون مع شخص يحمل البوابة الأخرى، تضيء القناة بينكما.`,
    chOff: 'غير مُحدَّدة في هذه الخريطة.',
    sits: (c: string) => `تقع في ${c}.`,
    active: 'مفعّلة في هذه الخريطة', notActive: 'غير مفعّلة في هذه الخريطة.',
    design: 'Design', personality: 'Personality',
    designTitle: 'التصميم اللاواعي (Design، بالأحمر)',
    designText: 'العمود الأحمر هو التصميم: السماء قبل الولادة بنحو ثلاثة أشهر، حين كانت الشمس قبل موضعها بـ88 درجة. إنه الجانب اللاواعي: ما يعيشه جسدك، وما يراه الناس فيك غالبًا قبل أن تراه.',
    personalityTitle: 'الشخصية الواعية (Personality، بالأسود)',
    personalityText: 'العمود الأسود هو الشخصية: السماء لحظة الولادة. إنه الجانب الواعي: ما تعرفه وتتعرّف فيه على نفسك.',
    columns: 'كل سطر كوكب، مع البوابة والخط اللذين كان فيهما. اضغط على سطر لتعرف معناه.',
    planetIn: (p: string, side: string) => `${p} · ${side}`,
    close: 'إغلاق',
  },
};

function Para({ h, body, italic }: { h?: string; body?: string; italic?: boolean }) {
  if (!body) return null;
  return (
    <View style={{ gap: 4, marginTop: 12 }}>
      {h ? <Txt v="label" color={C.red}>{h}</Txt> : null}
      <Txt v={italic ? 'italic' : undefined}>{body}</Txt>
    </View>
  );
}

export function ExplainSheet({ chart, pick, onClose, locked, lockName }: { chart: Chart; pick: Pick | null; onClose: () => void; locked?: boolean; lockName?: string }) {
  const { c, lang } = useApp();
  const L = useLabels();
  const { row } = useDir();
  const x = X[lang];
  const planets = c.planets as Record<string, { name: string; text: string }>;
  const lines = c.lines as Record<string, { name: string; text: string }>;
  const channels = c.channels as Record<string, { name: string; text: string }>;


  let kicker = '';
  let title = '';
  let body: React.ReactNode = null;

  if (pick?.kind === 'centre') {
    const k = pick.id;
    kicker = x.centre;
    title = L.centre(k);
    body = <CentreMore key={k} id={k} chart={chart} locked={locked} lockName={lockName} />;
  } else if (pick?.kind === 'channel') {
    const key = channels[`${pick.a}-${pick.b}`] ? `${pick.a}-${pick.b}` : `${pick.b}-${pick.a}`;
    kicker = `${x.channel} \u202A${key}\u202C`;
    title = L.channel(key)?.name ?? key;
    body = <ChannelMore key={key} id={key} chart={chart} locked={locked} lockName={lockName} />;
  } else if (pick?.kind === 'gate') {
    const g = pick.gate;
    kicker = `${x.gate} ${g}`;
    title = L.gate(g)?.name ?? String(g);
    body = <GateDetail key={g} gate={g} chart={chart} locked={locked} lockName={lockName} />;
  } else if (pick?.kind === 'row') {
    const a = pick.act, side = pick.side === 'design' ? x.design : x.personality;
    const p = planets[a.planet], ln = lines[String(a.line)];
    kicker = x.planetIn(p?.name ?? a.planet, side);
    title = `${a.gate}.${a.line} · ${L.gate(a.gate)?.name ?? ''}`;
    const planetTab = (
      <View>
        <Txt v="small" color={pick.side === 'design' ? C.red : C.ink}>{pick.side === 'design' ? x.designTitle : x.personalityTitle}</Txt>
        <Para h={p?.name} body={PLANETS_DEEP[lang][a.planet]?.rules ?? p?.text} />
        <Para body={PLANETS_DEEP[lang][a.planet]?.[pick.side]} />
        <Para h={`${x.line} ${a.line} · ${ln?.name ?? ''}`} body={GATE_LINES[a.gate]?.[a.line]?.[lang] ?? ln?.text} />
        <Para h={x.ask} body={PLANETS_DEEP[lang][a.planet]?.ask} italic />
      </View>
    );
    body = <GateDetail key={pick.side + a.planet} gate={a.gate} chart={chart} skipActs locked={locked} lockName={lockName} lead={{ key: 'planet', label: TAB_LABELS[lang].planet, node: locked ? <ReadingLock kind={lockName ? 'other' : 'mine'} name={lockName} /> : planetTab }} />;
  } else if (pick?.kind === 'side') {
    kicker = pick.side === 'design' ? x.design : x.personality;
    title = pick.side === 'design' ? x.designTitle : x.personalityTitle;
    body = (
      <>
        <Txt>{pick.side === 'design' ? x.designText : x.personalityText}</Txt>
        <Para body={x.columns} />
      </>
    );
  }

  return (
    <Modal visible={!!pick} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable onPress={onClose} style={{ flex: 1, backgroundColor: 'rgba(20,13,9,0.45)' }} accessibilityLabel={x.close} />
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '78%', backgroundColor: C.cream, borderTopLeftRadius: 22, borderTopRightRadius: 22, paddingTop: 10 }}>
        <View style={{ alignSelf: 'center', width: 44, height: 5, borderRadius: 3, backgroundColor: C.line, marginBottom: 6 }} />
        <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 44, paddingTop: 8 }}>
          <View style={{ flexDirection: row, justifyContent: 'space-between', alignItems: 'center' }}>
            <Txt v="label" color={C.red}>{kicker}</Txt>
            <Pressable onPress={onClose} hitSlop={12} accessibilityRole="button" accessibilityLabel={x.close}>
              <Txt v="label">✕</Txt>
            </Pressable>
          </View>
          <Txt v="title" style={{ marginTop: 6, marginBottom: 8 }}>{title}</Txt>
          {body}
        </ScrollView>
      </View>
    </Modal>
  );
}
