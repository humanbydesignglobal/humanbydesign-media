// Deeper channel sections, shared by the tap sheet, Learn and the full reading.
import React from 'react';
import { View } from 'react-native';
import { CHANNEL_GUIDE, CIRCUIT_TEXT, ENERGY_TEXT, channelEnergy } from '../content/channel-guide';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { Txt } from './ui';

const X = {
  en: { what: 'What it is', energy: 'Kind of energy', circuit: 'Circuit', together: 'With other people', try: 'Try this' },
  ar: { what: 'شو هيّي', energy: 'نوع الطاقة', circuit: 'الدايرة', together: 'مع الناس', try: 'جرّب' },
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

export function ChannelMore({ id, part }: { id: string; part?: 'top' | 'bottom' }) {
  const { lang, c } = useApp();
  const x = X[lang];
  const g = CHANNEL_GUIDE[id]?.[lang];
  const e = ENERGY_TEXT[lang][channelEnergy(id)];
  const circ = (c.circuitOf as Record<string, string>)[id];
  const top = (
    <>
      <Block h={x.what} body={g?.about} />
      <Block h={`${x.energy}: ${e.name}`} body={e.text} />
      {circ ? <Block h={x.circuit} body={CIRCUIT_TEXT[lang][circ]} /> : null}
    </>
  );
  const bottom = (
    <>
      <Block h={x.together} body={g?.together} />
      <Block h={x.try} body={g?.try} italic />
    </>
  );
  return <View>{part === 'top' ? top : part === 'bottom' ? bottom : <>{top}{bottom}</>}</View>;
}
