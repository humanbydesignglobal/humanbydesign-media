// Deeper centre sections, shared by the tap sheet, Learn and the full reading.
// With a chart: how this centre feels for THIS person (defined, open, or completely open).
// Without one: both sides.
import React from 'react';
import { View } from 'react-native';
import { CENTRES_DEEP } from '../content/centres-deep';
import { CENTRE_GATES, type CentreId, type Chart } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { Txt } from './ui';

const X = {
  en: { how: 'How it works', feelsDefined: 'When it is defined', feelsOpen: 'When it is open', forYou: 'How it tends to feel for you', empty: 'Completely open', try: 'Try this', note: 'A symbolic link in the system, not medical information.' },
  ar: { how: 'كيف بيشتغل', feelsDefined: 'لما يكون ملوّن', feelsOpen: 'لما يكون مفتوح', forYou: 'كيف غالباً بتحسّه إنت', empty: 'مفتوح كلياً', try: 'جرّب', note: 'رابط رمزي بالنظام، مش معلومة طبيّة.' },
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

export function CentreMore({ id, chart }: { id: CentreId; chart?: Chart | null }) {
  const { lang } = useApp();
  const x = X[lang];
  const d = CENTRES_DEEP[lang][id];
  if (!d) return null;
  const def = chart ? !!chart.defined[id] : null;
  const empty = chart ? !CENTRE_GATES[id].some((g) => chart.gates.includes(g)) : false;
  return (
    <View>
      <Txt v="small" color={C.muted} style={{ marginTop: 8 }}>{d.kind}</Txt>
      <Block h={x.how} body={d.about} />
      <Txt v="small" color={C.muted} style={{ marginTop: 6 }}>{`${d.body} ${x.note}`}</Txt>
      {def === null ? (
        <>
          <Block h={x.feelsDefined} body={d.definedLife} />
          <Block h={x.feelsOpen} body={d.openLife} />
          <Block h={x.empty} body={d.emptyLife} />
        </>
      ) : (
        <>
          <Block h={x.forYou} body={def ? d.definedLife : d.openLife} />
          {!def && empty ? <Block h={x.empty} body={d.emptyLife} /> : null}
          <Block h={x.try} body={def ? d.tryDefined : d.tryOpen} italic />
        </>
      )}
    </View>
  );
}
