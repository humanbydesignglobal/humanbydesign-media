// One gate, explained in full: what it is, how it shows up, gift and shadow, its channels
// (and whether this chart completes them), and one thing to try. Used by the tap sheet,
// the Learn gate page and the full reading, so a gate reads the same everywhere.
import React from 'react';
import { Pressable, View } from 'react-native';
import { GATE_GUIDE, gatePartners } from '../content/gate-guide';
import { GATES_DEEP } from '../content/gates-deep';
import type { Chart } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { useLabels } from './ChartView';
import { Txt } from './ui';

const X = {
  en: {
    iching: 'I Ching root', what: 'What it is', life: 'How it shows up', gift: 'Gift', shadow: 'Shadow', try: 'Try this',
    channels: 'Channels it belongs to',
    full: (p: number) => `You also have gate ${p}, so this channel is defined in your chart: a consistent part of how you work.`,
    hanging: (p: number) => `You don't have gate ${p}, so here this is a hanging gate. It lights up fully with people, or on days of the transits, that carry gate ${p}.`,
    neither: (p: number) => `Together with gate ${p}, it forms this channel.`,
    notYours: 'This gate is not active in your chart. You meet its energy through other people and the daily transits, and you may notice it most when you are around someone who carries it.',
  },
  ar: {
    iching: 'أصلها بالـ I Ching', what: 'شو هيّي', life: 'كيف بتبيّن بالحياة', gift: 'الهديّة', shadow: 'الظلّ', try: 'جرّب',
    channels: 'الـ channels اللي هيّي جزء منها',
    full: (p: number) => `عندك كمان الـ gate ${p}، فهالـ channel ملوّنة بخريطتك: جزء ثابت من طريقة شغلك.`,
    hanging: (p: number) => `ما عندك الـ gate ${p}، فهون هيدي hanging gate. بتضوي عالآخر مع ناس، أو بأيام الـ transits، اللي فيها الـ gate ${p}.`,
    neither: (p: number) => `مع الـ gate ${p}، بتعمل هالـ channel.`,
    notYours: 'هالـ gate مش شغّالة بخريطتك. بتلتقي طاقتها عبر ناس تانيين وعبر الـ transits اليوميّة، ويمكن تحسّ فيها أكتر لما تكون حدّ حدا عندو ياها.',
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

export function GateDetail({ gate, chart, skipLead, onChannel }: { gate: number; chart?: Chart | null; skipLead?: boolean; onChannel?: (key: string) => void }) {
  const { lang } = useApp();
  const L = useLabels();
  const x = X[lang];
  const guide = GATE_GUIDE[gate];
  const text = guide?.[lang];
  const deep = GATES_DEEP[lang][String(gate)];
  const has = (g: number) => !!chart?.gates.includes(g);
  const mine = has(gate);
  return (
    <View>
      {guide ? <Txt v="small" color={C.muted}>{`${x.iching}: ${guide.iching[lang]}`}</Txt> : null}
      {chart && !mine ? <Txt v="small" color={C.muted} style={{ marginTop: 8 }}>{x.notYours}</Txt> : null}
      {!skipLead ? <Txt style={{ marginTop: 8 }}>{L.gate(gate)?.text}</Txt> : null}
      <Block h={x.what} body={text?.about} />
      <Block h={x.life} body={text?.life} />
      <Block h={x.gift} body={deep?.gift} />
      <Block h={x.shadow} body={deep?.shadow} />
      <View style={{ gap: 6, marginTop: 12 }}>
        <Txt v="label" color={C.red}>{x.channels}</Txt>
        {gatePartners(gate).map((p) => (
          <Pressable key={p.key} disabled={!onChannel} onPress={() => onChannel?.(p.key)} style={{ gap: 2, paddingVertical: 4 }}>
            <Txt v="medium" color={onChannel ? C.red : undefined}>{`${L.channel(p.key)?.name ?? p.name} ‪${p.key}‬`}</Txt>
            <Txt v="small">{chart && mine ? (has(p.partner) ? x.full(p.partner) : x.hanging(p.partner)) : x.neither(p.partner)}</Txt>
          </Pressable>
        ))}
      </View>
      <Block h={x.try} body={text?.try} italic />
    </View>
  );
}
