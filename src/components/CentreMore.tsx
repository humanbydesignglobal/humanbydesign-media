// A centre, read for THIS person first (Cici, 1 Dec 2026: explain in relevance to the person).
// With a chart: "In your chart" (defined / open / completely open, which of their gates and
// channels sit there, whether it is their authority or makes their type, how it feels, the
// trap, wisdom and question for an open centre, and one thing to try), then "About this centre".
// Without a chart: the general explanation of both states.
import React from 'react';
import { View } from 'react-native';
import { CENTRES_DEEP } from '../content/centres-deep';
import { CENTRE_GATES, type CentreId, type Chart } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { useLabels } from './ChartView';
import { Txt } from './ui';
import { ReadingLock } from './Lock';
import { TAB_LABELS, Tabs } from './Tabs';

const AUTH_CENTRE: Partial<Record<string, CentreId>> = {
  Emotional: 'SolarPlexus', Sacral: 'Sacral', Splenic: 'Spleen', 'Ego Manifested': 'Heart', 'Ego Projected': 'Heart', 'Self-Projected': 'G',
};

const X = {
  en: {
    yours: 'In your chart', about: 'About this centre', how: 'How it works',
    feelsDefined: 'When it is defined', feelsOpen: 'When it is open', empty: 'Completely open',
    trap: 'Where it can trip you', wise: 'What it can make you wise in', ask: 'Ask yourself', try: 'Try this',
    note: 'A symbolic link in the system, not medical information.',
    defined: (c: string) => `Your ${c} is defined (coloured). This part of you works the same way every day, and other people feel it from you.`,
    open: (c: string) => `Your ${c} is open (white). You take in this energy from the people around you and feel it amplified.`,
    emptyIs: (c: string) => `Your ${c} is completely open: you have no gates here at all.`,
    gates: (list: string) => `Your gates here: ${list}.`,
    gatesOpen: (list: string) => `You still carry ${list} here: consistent threads in an open centre.`,
    via: (list: string) => `It is defined through your ${list}.`,
    authority: (a: string) => `This centre is your authority (${a}): it is where your decisions are meant to come from.`,
    sacralYes: (t: string) => `This defined Sacral is what makes you a ${t}: sustainable energy that answers through your gut.`,
    sacralNo: 'An open Sacral means you do not have consistent work energy of your own, which is why rest and knowing when to stop matter so much for you.',
    feels: 'How it tends to feel',
  },
  ar: {
    yours: 'في خريطتك', about: 'عن هذا المركز', how: 'كيف يعمل',
    feelsDefined: 'حين يكون مُحدَّدًا', feelsOpen: 'حين يكون مفتوحًا', empty: 'مفتوح كليًّا',
    trap: 'أين قد يُوقعك', wise: 'فيمَ قد يجعلك حكيمًا', ask: 'اسأل نفسك', try: 'جرّب',
    note: 'رابط رمزي في النظام، وليس معلومة طبية.',
    defined: (c: string) => `${c} لديك مُحدَّد (Defined). يعمل هذا الجزء منك بالطريقة نفسها كل يوم، ويشعر به الناس منك.`,
    open: (c: string) => `${c} لديك مفتوح (أبيض). تستقبل هذه الطاقة ممّن حولك وتشعر بها مضخّمة.`,
    emptyIs: (c: string) => `${c} لديك مفتوح كليًّا: لا توجد لديك أي بوابة فيه.`,
    gates: (list: string) => `بواباتك هنا: ${list}.`,
    gatesOpen: (list: string) => `ما زلت تحمل ${list} هنا: خيوط ثابتة في مركز مفتوح.`,
    via: (list: string) => `مُحدَّد عبر ${list} لديك.`,
    authority: (a: string) => `هذا المركز هو سلطتك الداخلية (${a}): من هنا ينبغي أن تخرج قراراتك.`,
    sacralYes: (t: string) => `هذا المركز العجزي المُحدَّد هو ما يجعلك ${t}: طاقة مستدامة تستجيب من بطنك.`,
    sacralNo: 'المركز العجزي المفتوح يعني أنك لا تملك طاقة عمل ثابتة خاصة بك، لذا فالراحة ومعرفة متى تتوقّف مهمّتان جدًّا لك.',
    feels: 'كيف تشعر به غالبًا',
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

export function CentreMore({ id, chart, locked, lockName }: { id: CentreId; chart?: Chart | null; locked?: boolean; lockName?: string }) {
  const { lang, c } = useApp();
  const L = useLabels();
  const x = X[lang];
  const d = CENTRES_DEEP[lang][id];
  const base = (c.centres as Record<string, { does: string; defined: string; open: string; trap?: string; wisdom?: string; question?: string }>)[id];
  if (!d) return null;

  const general = (
    <>
      <Txt v="small" color={C.muted} style={{ marginTop: 4 }}>{d.kind}</Txt>
      <Txt style={{ marginTop: 6 }}>{d.about}</Txt>
      <Txt v="small" color={C.muted} style={{ marginTop: 6 }}>{`${d.body} ${x.note}`}</Txt>
    </>
  );

  const T = TAB_LABELS[lang];
  const meaning = (
    <View>
      <Txt>{base?.does}</Txt>
      {general}
    </View>
  );
  if (!chart) {
    return (
      <Tabs
        tabs={[
          { key: 'meaning', label: T.meaning, node: meaning },
          { key: 'life', label: T.life, node: (
            <View>
              <Block h={x.feelsDefined} body={d.definedLife} />
              <Block h={x.feelsOpen} body={d.openLife} />
              <Block h={x.empty} body={d.emptyLife} />
            </View>
          ) },
        ]}
      />
    );
  }

  const name = L.centre(id);
  const def = !!chart.defined[id];
  const myGates = CENTRE_GATES[id].filter((g) => chart.gates.includes(g));
  const gateList = myGates.map((g) => `${g} ${L.gate(g)?.name ?? ''}`.trim()).join(lang === 'ar' ? '، ' : ', ');
  const chans = chart.channels.filter((ch) => ch.from === id || ch.to === id)
    .map((ch) => `${L.channel(ch.key)?.name ?? ch.name} ‪${ch.key}‬`).join(lang === 'ar' ? '، ' : ', ');
  const isAuth = AUTH_CENTRE[chart.authority] === id;

  const you = (
      <View style={{ gap: 10 }}>
        <Txt v="medium">{def ? x.defined(name) : myGates.length ? x.open(name) : x.emptyIs(name)}</Txt>
        {def && chans ? <Txt>{x.via(chans)}</Txt> : null}
        {myGates.length ? <Txt>{def ? x.gates(gateList) : x.gatesOpen(gateList)}</Txt> : null}
        {isAuth ? <Txt>{x.authority(L.auth(chart.authority))}</Txt> : null}
        {id === 'Sacral' ? <Txt>{def ? x.sacralYes(L.type(chart.type).name) : x.sacralNo}</Txt> : null}
        <Block h={x.feels} body={def ? d.definedLife : myGates.length ? d.openLife : d.emptyLife} />
      </View>
  );
  const inLife = (
    <View>
      {!def ? <Txt v="label" color={C.red}>{x.trap}</Txt> : null}
      {!def ? <Txt style={{ marginTop: 4 }}>{base?.trap}</Txt> : null}
      {!def ? <Block h={x.wise} body={base?.wisdom} /> : null}
      {!def ? <Block h={x.ask} body={base?.question} italic /> : null}
      <Block h={x.try} body={def ? d.tryDefined : d.tryOpen} italic />
    </View>
  );
  return (
    <Tabs
      initial={locked && chart ? 'meaning' : undefined}
      tabs={[
        { key: 'you', label: T.you, node: locked ? <ReadingLock kind={lockName ? 'other' : 'mine'} name={lockName} /> : you },
        { key: 'life', label: T.life, node: locked ? <ReadingLock kind={lockName ? 'other' : 'mine'} name={lockName} /> : inLife },
        { key: 'meaning', label: T.meaning, node: meaning },
      ]}
    />
  );
}
