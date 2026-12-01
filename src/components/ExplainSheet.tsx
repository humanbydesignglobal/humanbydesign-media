// Tap anything on the bodygraph (a centre, a channel, a gate) or a row in the
// Design / Personality columns, and this sheet explains what it means in this chart.
import React from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { CHANNELS_DEEP } from '../content/channels-deep';
import { GATE_CENTRE, type Activation, type CentreId, type Chart } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { useLabels } from './ChartView';
import { GateDetail } from './GateDetail';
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
    definedHere: 'ملوّن بهالخريطة (defined)', openHere: 'أبيض بهالخريطة (open)',
    whatItDoes: 'شو بيعمل', gift: 'الهدية', shadow: 'الظل', watch: 'انتبه لـ', inLife: 'بالحياة',
    trap: 'وين ممكن يوقّعك', wise: 'بشو ممكن يخلّيك حكيم', ask: 'اسأل حالك',
    chOn: 'ملوّنة بهالخريطة: البوابتين شغّالين، فهالطاقة بتشتغل بنفس الطريقة كل يوم.',
    chHalf: (g: number) => `بس البوابة ${g} شغّالة هون، يعني «hanging gate». لما تكون مع حدا عندو البوابة التانية، القناة بتضوي بيناتكن.`,
    chOff: 'مش ملوّنة بهالخريطة.',
    sits: (c: string) => `موجودة بمركز ${c}.`,
    active: 'شغّالة بهالخريطة', notActive: 'مش شغّالة بهالخريطة.',
    design: 'Design', personality: 'Personality',
    designTitle: 'الـDesign (الأحمر)',
    designText: 'العمود الأحمر هوّي الـDesign: السما تقريبًا تلات أشهر قبل الولادة، لما كانت الشمس 88 درجة قبل. هوّي الجهة اللاواعية: يلي جسمك عم يعيشو، ويلي الناس كتير مرّات بيشوفوه فيك قبلك.',
    personalityTitle: 'الـPersonality (الأسود)',
    personalityText: 'العمود الأسود هوّي الـPersonality: السما بلحظة الولادة. هوّي الجهة الواعية: يلي بتعرفو وبتعرف حالك فيه.',
    columns: 'كل سطر هوّي كوكب، مع البوابة والخط يلي كان فيهن. كبس على سطر لتعرف شو يعني.',
    planetIn: (p: string, side: string) => `${p} · ${side}`,
    close: 'سكّر',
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

export function ExplainSheet({ chart, pick, onClose }: { chart: Chart; pick: Pick | null; onClose: () => void }) {
  const { c, lang } = useApp();
  const L = useLabels();
  const { row } = useDir();
  const x = X[lang];
  const planets = c.planets as Record<string, { name: string; text: string }>;
  const lines = c.lines as Record<string, { name: string; text: string }>;
  const centres = c.centres as Record<string, { does: string; defined: string; open: string; trap?: string; wisdom?: string; question?: string }>;
  const channels = c.channels as Record<string, { name: string; text: string }>;

  const actsOf = (g: number) => [
    ...chart.personality.filter((a) => a.gate === g).map((a) => ({ a, side: 'personality' as const })),
    ...chart.design.filter((a) => a.gate === g).map((a) => ({ a, side: 'design' as const })),
  ];

  let kicker = '';
  let title = '';
  let body: React.ReactNode = null;

  if (pick?.kind === 'centre') {
    const k = pick.id, def = !!chart.defined[k], d = centres[k];
    kicker = x.centre;
    title = L.centre(k);
    body = (
      <>
        <Txt v="label" color={def ? C.red : C.muted}>{def ? x.definedHere : x.openHere}</Txt>
        <Para h={x.whatItDoes} body={d?.does} />
        <Para body={def ? d?.defined : d?.open} />
        {!def ? <Para h={x.trap} body={d?.trap} /> : null}
        {!def ? <Para h={x.wise} body={d?.wisdom} /> : null}
        {!def ? <Para h={x.ask} body={d?.question} italic /> : null}
        <CentreMore id={k} chart={chart} />
      </>
    );
  } else if (pick?.kind === 'channel') {
    const key = channels[`${pick.a}-${pick.b}`] ? `${pick.a}-${pick.b}` : `${pick.b}-${pick.a}`;
    const ch = L.channel(key);
    const deep = CHANNELS_DEEP[lang][key];
    const onA = actsOf(pick.a).length > 0, onB = actsOf(pick.b).length > 0;
    kicker = `${x.channel} \u202A${key}\u202C`;
    title = ch?.name ?? key;
    body = (
      <>
        <Txt v="label" color={onA && onB ? C.red : C.muted}>{onA && onB ? x.chOn : onA ? x.chHalf(pick.a) : onB ? x.chHalf(pick.b) : x.chOff}</Txt>
        <Txt v="small" style={{ marginTop: 6 }}>{`${L.centre(GATE_CENTRE[pick.a])} ↔ ${L.centre(GATE_CENTRE[pick.b])}`}</Txt>
        <Para body={ch?.text} />
        <ChannelMore id={key} part="top" />
        <Para h={x.inLife} body={deep?.life} />
        <Para h={x.gift} body={deep?.gift} />
        <Para h={x.watch} body={deep?.watch} />
        <ChannelMore id={key} part="bottom" />
        {[pick.a, pick.b].map((g) => (
          <Txt key={g} v="small" style={{ marginTop: 10 }}>{`${x.gate} ${g} · ${L.gate(g)?.name}: ${L.gate(g)?.text}`}</Txt>
        ))}
      </>
    );
  } else if (pick?.kind === 'gate') {
    const g = pick.gate, acts = actsOf(g);
    kicker = `${x.gate} ${g}`;
    title = L.gate(g)?.name ?? String(g);
    body = (
      <>
        <Txt v="small">{x.sits(L.centre(GATE_CENTRE[g]))}</Txt>
        {acts.length ? (
          <View style={{ marginTop: 10, gap: 4 }}>
            <Txt v="label" color={C.red}>{x.active}</Txt>
            {acts.map(({ a, side }, i) => (
              <Txt key={i} v="small" color={side === 'design' ? C.red : C.ink}>
                {`${planets[a.planet]?.name ?? a.planet} · ${side === 'design' ? x.design : x.personality} · ${x.line} ${a.line}`}
              </Txt>
            ))}
          </View>
        ) : null}
        <View style={{ marginTop: 12 }}><GateDetail gate={g} chart={chart} /></View>
      </>
    );
  } else if (pick?.kind === 'row') {
    const a = pick.act, side = pick.side === 'design' ? x.design : x.personality;
    const p = planets[a.planet], ln = lines[String(a.line)];
    kicker = x.planetIn(p?.name ?? a.planet, side);
    title = `${a.gate}.${a.line} · ${L.gate(a.gate)?.name ?? ''}`;
    body = (
      <>
        <Txt v="small" color={pick.side === 'design' ? C.red : C.ink}>{pick.side === 'design' ? x.designTitle : x.personalityTitle}</Txt>
        <Para h={p?.name} body={PLANETS_DEEP[lang][a.planet]?.rules ?? p?.text} />
        <Para body={PLANETS_DEEP[lang][a.planet]?.[pick.side]} />
        <Para h={x.ask} body={PLANETS_DEEP[lang][a.planet]?.ask} italic />
        <Para h={`${x.line} ${a.line} · ${ln?.name ?? ''}`} body={ln?.text} />
        <Txt v="title" style={{ marginTop: 22, fontSize: 22, lineHeight: 30 }}>{`${x.gate} ${a.gate} · ${L.gate(a.gate)?.name ?? ''}`}</Txt>
        <GateDetail gate={a.gate} chart={chart} />
      </>
    );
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
