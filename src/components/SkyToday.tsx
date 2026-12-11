// "In the sky today" on Today: what the Sun, Earth and Moon bring, and exactly how today's
// sky meets this chart (your gates it lights up, channels it completes, open centres it fills).
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { GATE_GUIDE, gateCentre } from '../content/gate-guide';
import { analyseGates, transits, type Chart, type CentreId } from '../engine/hd';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { useLabels } from './ChartView';
import { Button, Card, Section, Txt } from './ui';
import { GenZ } from './GenZ';
import { ReadingLock } from './Lock';

const FAST = ['Sun', 'Earth', 'Moon', 'Mercury', 'Venus', 'Mars'];

const X = {
  en: {
    title: 'In the sky today',
    lead: 'Transits are where the planets are right now. They touch everyone, and they meet each chart differently. The Sun and Earth set the theme for about six days; the Moon changes gate about every ten hours.',
    sun: (g: number, n: string) => `The Sun is in gate ${g}, ${n}`,
    earth: (g: number, n: string) => `The Earth is in gate ${g}, ${n}`,
    moon: (g: number, n: string) => `The Moon is in gate ${g}, ${n}`,
    sunRole: 'The theme everyone feels most this week.',
    earthRole: 'What grounds the week.',
    moonRole: 'The mood of the next few hours.',
    forYou: 'How today meets your chart',
    lit: (p: string, g: number, n: string) => `${['Sun', 'Earth', 'Moon'].includes(p) ? 'The ' + p : p} is in your own gate ${g}, ${n}. A theme you always carry is turned up today.`,
    chan: (name: string, key: string) => `${name} ‪${key}‬ is complete today`,
    chanHow: (mine: number[], sky: string) => (mine.length ? `You carry gate ${mine.join(' and ')}; ${sky} brings the other half. ` : `${sky} brings both gates. `),
    centre: (c: string, does: string) => `Your open ${c} is defined by the sky today. You may feel it more steadily than usual: ${does.charAt(0).toLowerCase() + does.slice(1)} It is borrowed, so enjoy it without making it who you are.`,
    none: 'Today\'s sky does not complete any channel for you. A good day to notice your own, consistent energy.',
    slow: 'moves slowly, so this lasts for a while',
    more: 'Read the full gate',
    summary: (ch: number, ce: number, lit: number) => [lit ? `${lit} of your own gates are lit up` : '', ch ? `${ch} channel${ch > 1 ? 's' : ''} completed for you` : '', ce ? `${ce} open centre${ce > 1 ? 's' : ''} filled` : ''].filter(Boolean).join(', ') + '.',
    quiet: 'A quiet sky for you today: a good day to notice your own steady energy.',
    seeAll: "See today's sky",
    carry: (who: string, moon?: boolean) => `You carry this gate yourself (${who}), so ${moon ? 'the next few hours turn' : 'this week turns'} up a theme that is already yours.`,
    lands: (c: string, def: boolean) => (def ? `For you it lands in your defined ${c}, where you already have steady energy.` : `For you it lands in your open ${c}, so you may feel it more through other people than from yourself.`),
  },
  ar: {
    title: 'في السماء اليوم',
    lead: 'العبور (Transits) هو مواقع الكواكب الآن. يلامس الجميع، ويلتقي بكل خريطة بطريقة مختلفة. تحدّد الشمس والأرض الموضوع لنحو ستة أيام، ويغيّر القمر بوابته كل عشر ساعات تقريبًا.',
    sun: (g: number, n: string) => `الشمس في البوابة ${g}، ${n}`,
    earth: (g: number, n: string) => `الأرض في البوابة ${g}، ${n}`,
    moon: (g: number, n: string) => `القمر في البوابة ${g}، ${n}`,
    sunRole: 'الموضوع الذي يشعر به الجميع أكثر من غيره هذا الأسبوع.',
    earthRole: 'ما يثبّت الأسبوع.',
    moonRole: 'مزاج الساعات القليلة القادمة.',
    forYou: 'كيف يلتقي اليوم بخريطتك',
    lit: (p: string, g: number, n: string) => `${p} في بوابتك ${g}، ${n}. موضوع تحمله دائمًا، وصوته أعلى اليوم.`,
    chan: (name: string, key: string) => `قناة ${name} ‪${key}‬ مكتملة اليوم`,
    chanHow: (mine: number[], sky: string) => (mine.length ? `لديك البوابة ${mine.join(' و')}، ويجلب ${sky} النصف الآخر. ` : `يجلب ${sky} النصفين معًا. `),
    centre: (c: string, does: string) => `${c} المفتوح لديك ملوَّن بالسماء اليوم. قد تشعر به أثبت من المعتاد: ${does} إنه مستعار، فاستمتع به دون أن تعدّه جزءًا منك.`,
    none: 'لا تُكمل سماء اليوم أي قناة لديك. يوم جميل لتنتبه إلى طاقتك الثابتة.',
    slow: 'يتحرّك ببطء، فيطول أثره',
    more: 'اقرأ البوابة كاملة',
    summary: (ch: number, ce: number, lit: number) => [lit ? `${lit} من بواباتك مضاءة` : '', ch ? `${ch} قنوات مكتملة لك` : '', ce ? `${ce} مراكز مفتوحة ملوّنة` : ''].filter(Boolean).join('، ') + '.',
    quiet: 'سماء هادئة لك اليوم: يوم جميل لتنتبه إلى طاقتك الثابتة.',
    seeAll: 'اطّلع على سماء اليوم',
    carry: (who: string, moon?: boolean) => `هذه البوابة لديك أيضًا (${who})، ف${moon ? 'الساعات القادمة ترفع' : 'هذا الأسبوع يرفع'} صوت موضوع هو لك أصلًا.`,
    lands: (c: string, def: boolean) => (def ? `تقع لديك في ${c} المُحدَّد، حيث لديك طاقة ثابتة أصلًا.` : `تقع لديك في ${c} المفتوح، فقد تشعر بها عبر الآخرين أكثر مما تشعر بها من داخلك.`),
  },
};

function Planet({ head, role, g, more, mine }: { head: string; role: string; g: number; more: string; mine: string }) {
  const { lang } = useApp();
  const L = useLabels();
  return (
    <Pressable onPress={() => router.push(`/learn/gate/${g}`)} style={{ gap: 6 }}>
      <Txt v="title" style={{ fontSize: 22, lineHeight: 30 }}>{head}</Txt>
      <Txt v="small" color={C.muted}>{role}</Txt>
      <Txt v="medium" color={C.red}>{mine}</Txt>
      <Txt>{L.gate(g)?.text}</Txt>
      <Txt v="small">{GATE_GUIDE[g]?.[lang].about}</Txt>
      <Txt v="small" color={C.red}>{more}</Txt>
    </Pressable>
  );
}

export function SkyToday({ chart, now, compact, locked }: { chart: Chart; now: Date; compact?: boolean; locked?: boolean }) {
  const { lang, c } = useApp();
  const L = useLabels();
  const x = X[lang];
  const sky = useMemo(() => transits(now), [now]);
  const by = (p: string) => sky.find((a) => a.planet === p)!;
  const sun = by('Sun'), earth = by('Earth'), moon = by('Moon');
  const pName = (p: string) => (c.planets as Record<string, { name: string }>)[p]?.name ?? p;

  const mine = new Set(chart.gates);
  const own = new Set(chart.channels.map((ch) => ch.key));
  const together = analyseGates(new Set([...chart.gates, ...sky.map((a) => a.gate)]));
  const newChannels = together.channels.filter((ch) => !own.has(ch.key));
  const newCentres = (Object.keys(together.defined) as CentreId[]).filter((k) => together.defined[k] && !chart.defined[k]);
  const lit = sky.filter((a) => FAST.includes(a.planet) && mine.has(a.gate));
  const centres = c.centres as Record<string, { does: string }>;
  const sideName = (side: 'personality' | 'design') => (side === 'design' ? 'Design' : 'Personality');
  const mineText = (g: number) => {
    const isMoon = g === moon.gate && g !== sun.gate && g !== earth.gate;
    const acts = [...chart.personality.filter((a) => a.gate === g).map((a) => ({ a, side: 'personality' as const })), ...chart.design.filter((a) => a.gate === g).map((a) => ({ a, side: 'design' as const }))];
    if (acts.length) return x.carry(acts.map(({ a, side }) => `${pName(a.planet)} ${sideName(side)} ${g}.${a.line}`).join(lang === 'ar' ? '، ' : ', '), isMoon);
    const ce = gateCentre(g);
    return ce ? x.lands(L.centre(ce), !!chart.defined[ce]) : '';
  };

  const skyFor = (gates: number[]) => {
    const ps = sky.filter((a) => gates.includes(a.gate) && !mine.has(a.gate)).map((a) => a.planet);
    const names = [...new Set(ps)].map(pName).join(lang === 'ar' ? ' و' : ' and ');
    return ps.every((p) => !FAST.includes(p)) ? `${names} (${x.slow})` : names;
  };

  if (compact) {
    const rows = [[x.sun, sun.gate], [x.earth, earth.gate], [x.moon, moon.gate]] as const;
    return (
      <Section label={x.title}>
        <Card style={{ gap: 0, paddingVertical: 8 }}>
          {rows.map(([f, g], i) => (
            <Pressable key={i} onPress={() => router.push(`/learn/gate/${g}`)} style={{ paddingVertical: 12, gap: 2, borderBottomWidth: i < 2 ? 1 : 0, borderColor: C.line }}>
              <Txt v="medium">{f(g, L.gate(g)?.name ?? '')}</Txt>
              {!locked ? <Txt v="small" color={C.muted}>{mineText(g)}</Txt> : null}
            </Pressable>
          ))}
        </Card>
        {locked ? <ReadingLock kind="sky" /> : (
          <>
            {(() => {
              // One insight in words beats a count: the channel today's sky completes with one of your own gates.
              const best = newChannels.find((ch) => mine.has(ch.a) || mine.has(ch.b)) ?? newChannels[0];
              if (!best) return <Txt>{lit.length || newCentres.length ? x.summary(0, newCentres.length, lit.length) : x.quiet}</Txt>;
              const nm = L.channel(best.key)?.name ?? best.name;
              const first = (L.channel(best.key)?.text ?? '').split(/(?<=[.!؟?])\s/)[0];
              return (
                <View style={{ gap: 4 }}>
                  <Txt v="medium">{lang === 'ar' ? `اليوم تُكمل السماء قناة ${nm} (${best.key}) معك.` : `Today the sky completes your ${nm} channel (${best.key}).`}</Txt>
                  {first ? <Txt v="small" color={C.muted}>{first}</Txt> : null}
                  {newChannels.length > 1 ? <Txt v="small" color={C.muted}>{lang === 'ar' ? `و${newChannels.length - 1} قنوات أخرى اليوم.` : `Plus ${newChannels.length - 1} more today.`}</Txt> : null}
                </View>
              );
            })()}
            <Button kind="ghost" title={x.seeAll} onPress={() => router.push('/sky')} />
          </>
        )}
      </Section>
    );
  }

  return (
    <Section label={x.title}>
      <Txt v="small">{x.lead}</Txt>
      <Card style={{ gap: 18 }}>
        <Planet head={x.sun(sun.gate, L.gate(sun.gate)?.name ?? '')} role={x.sunRole} g={sun.gate} more={x.more} mine={mineText(sun.gate)} />
        <Planet head={x.earth(earth.gate, L.gate(earth.gate)?.name ?? '')} role={x.earthRole} g={earth.gate} more={x.more} mine={mineText(earth.gate)} />
      </Card>
      <Card style={{ marginTop: 10, gap: 12 }}>
        <Txt v="label" color={C.red}>{x.forYou}</Txt>
        {lit.map((a) => <Txt key={a.planet}>{x.lit(pName(a.planet), a.gate, L.gate(a.gate)?.name ?? '')}</Txt>)}
        {newChannels.map((ch) => (
          <View key={ch.key} style={{ gap: 4 }}>
            <Txt v="medium">{x.chan(L.channel(ch.key)?.name ?? ch.name, ch.key)}</Txt>
            <Txt v="small">{x.chanHow([ch.a, ch.b].filter((g) => mine.has(g)), skyFor([ch.a, ch.b]))}{L.channel(ch.key)?.text}</Txt>
          </View>
        ))}
        {newCentres.map((k) => <Txt key={k}>{x.centre(L.centre(k), centres[k]?.does ?? '')}</Txt>)}
        {!newChannels.length && !lit.length ? <Txt>{x.none}</Txt> : null}
      </Card>
      <Card style={{ marginTop: 10 }}>
        <Planet head={x.moon(moon.gate, L.gate(moon.gate)?.name ?? '')} role={x.moonRole} g={moon.gate} more={x.more} mine={mineText(moon.gate)} />
      </Card>
    </Section>
  );
}
