import { feelThem, profileHarmony, supportDecision, supportSelf, typePair } from '../../content/relationship';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { BackLink } from '../../components/BackLink';
import { ChartBody, ChartHeader, useLabels } from '../../components/ChartView';
import { LifeTheme, Segmented, WorkBest, useChartTabs, type ChartTab } from '../../components/Purpose';
import { Button, Card, Section, Screen, Txt, useDir } from '../../components/ui';
import { GenZ } from '../../components/GenZ';
import { CONNECTION_TEXT, WITH_TYPE } from '../../content/extra';
import { connection, type ConnectionKind } from '../../engine/hd';
import { useApp } from '../../state/AppState';
import { C } from '../../theme';

const ORDER: ConnectionKind[] = ['spark', 'shared', 'teach', 'bend'];

export default function Person() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { people, me, t, lang, chartOf, removePerson, can } = useApp();
  const L = useLabels();
  const { row } = useDir();
  const [confirm, setConfirm] = useState(false);
  const [tab, setTab] = useState<'design' | 'together'>('design');
  const [sub, setSub] = useState<ChartTab>('design');
  const p = people.find((x) => x.id === id);
  const chartTabs = useChartTabs(p?.name ?? '');
  const chart = p ? chartOf(p) : null;
  const mine = me ? chartOf(me) : null;
  const conn = chart && mine ? connection(mine, chart) : null;
  if (!p || !chart) return <Screen><BackLink /></Screen>;

  return (
    <Screen>
      <BackLink />
      <View style={{ marginTop: 10 }}>
        <ChartHeader chart={chart} name={p.name} other who={p.id} unsure={p.timeUnsure} />
      </View>

      <View style={{ flexDirection: row, marginTop: 24, backgroundColor: C.paper2, borderRadius: 999, padding: 4 }}>
        {(['design', 'together'] as const).map((k) => (
          <Pressable
            key={k}
            onPress={() => setTab(k)}
            accessibilityRole="tab"
            accessibilityState={{ selected: tab === k }}
            style={{ flex: 1, minHeight: 44, borderRadius: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: tab === k ? C.esp : 'transparent' }}
          >
            <Txt v="medium" center color={tab === k ? C.cream : C.ink} style={{ fontSize: 14 }}>
              {k === 'design' ? t.theirDesign(p.name) : t.youTwo}
            </Txt>
          </Pressable>
        ))}
      </View>

      {tab === 'together' ? (
        <View>
          {conn ? (
        <Section label={t.together} title={t.togetherType(L.type(conn.together.type).name)}>
          <Txt v="small" color={C.muted}>{lang === 'ar' ? 'هذا نوع الطاقة التي تنشأ حين تكونان معًا، بعد جمع خريطتيكما. ليس نوعك ولا نوعه، بل الجو الذي تصنعانه معًا.' : `This is the energy your two charts make when you're together. It isn't your type or ${p.name}'s: it's the feel of the two of you as a pair.`}</Txt>
          <Card dark>
            <Txt v="hand" color={C.redDark}>{t.beingWith(p.name)}</Txt>
            <GenZ k="person" dark side="end" rot={5} size={lang === 'ar' ? 18 : 25} />
            <Txt color={C.cream}>{WITH_TYPE[lang][chart.type]}</Txt>
          </Card>
          {mine ? (
            <View style={{ gap: 14, marginTop: 18 }}>
              <View style={{ gap: 4 }}>
                <Txt v="label" color={C.red}>{lang === 'ar' ? 'كيف يلتقي نوعاكما' : 'How your types meet'}</Txt>
                <Txt>{typePair(mine.type, chart.type, lang)}</Txt>
              </View>
              <View style={{ gap: 4 }}>
                <Txt v="label" color={C.red}>{lang === 'ar' ? `البروفايل: ${mine.profile} و${chart.profile}` : `Profiles: ${mine.profile} and ${chart.profile}`}</Txt>
                {profileHarmony(mine.profile, chart.profile, lang).map((x, i) => <Txt key={i}>{x}</Txt>)}
              </View>
              {(() => {
                const inMe = feelThem(mine, chart, lang), inThem = feelThem(chart, mine, lang, true);
                const join = (l: string[]) => l.join(lang === 'ar' ? '، و' : ', ').replace(/, ([^,]*)$/, lang === 'ar' ? '$1' : ' and $1');
                return (
                  <View style={{ gap: 4 }}>
                    <Txt v="label" color={C.red}>{lang === 'ar' ? 'أين تشعران ببعضكما' : 'Where you feel each other'}</Txt>
                    <Txt>{inMe.length ? (lang === 'ar' ? `بقرب ${p.name} تشعر ب${join(inMe)}. هذا يعلّمك الكثير، لكنه ليس لك لتحمله.` : `Around ${p.name} you take in ${join(inMe)}. It can teach you a lot, but it is not yours to carry.`) : (lang === 'ar' ? `لا يُحدِّد ${p.name} أي مركز مفتوح لديك، فتبقى نفسك بقربه.` : `${p.name} defines none of your open centres, so you stay very much yourself around them.`)}</Txt>
                    <Txt>{inThem.length ? (lang === 'ar' ? `ويشعر ${p.name} بقربك ب${join(inThem)}.` : `Around you, ${p.name} takes in ${join(inThem)}.`) : (lang === 'ar' ? `ولا تُحدِّد أنت أي مركز مفتوح لدى ${p.name}.` : `You define none of ${p.name}'s open centres.`)}</Txt>
                  </View>
                );
              })()}
              <View style={{ gap: 4 }}>
                <Txt v="label" color={C.red}>{lang === 'ar' ? 'حين تقرّران معًا' : 'Deciding together'}</Txt>
                <Txt>{supportDecision(chart.authority, p.name, lang)}</Txt>
                <Txt>{supportSelf(mine.authority, lang)}</Txt>
              </View>
            </View>
          ) : null}
          <Txt v="label" style={{ marginTop: 18 }}>{t.howMeet}</Txt>
          {conn.channels.length === 0 ? <Txt>{t.noLinks}</Txt> : null}
          {ORDER.map((kind) => {
            const list = conn.channels.filter((c) => c.kind === kind);
            if (!list.length) return null;
            const info = CONNECTION_TEXT[lang][kind];
            return (
              <Card key={kind}>
                <Txt v="title" style={{ fontSize: 24, lineHeight: 34 }}>{info.title}</Txt>
                <Txt v="small">{info.text}</Txt>
                <View style={{ gap: 8, marginTop: 6 }}>
                  {list.map((c) => {
                    const who = c.from === 'a' ? t.you : c.from === 'b' ? p.name : null;
                    return (
                      <View key={c.key} style={{ flexDirection: row, gap: 10, alignItems: 'baseline' }}>
                        <Txt v="medium" style={{ flex: 1 }}>{L.channel(c.key).name}</Txt>
                        <Txt v="small">{who ? `${who} · ${c.key}` : c.key}</Txt>
                      </View>
                    );
                  })}
                </View>
              </Card>
            );
          })}
        </Section>
      ) : null}

        </View>
      ) : (
        <View>
          <Segmented value={sub} options={chartTabs} onChange={setSub} />
          {sub === 'design' ? (
            <>
              <ChartBody chart={chart} who={p.id} name={p.name} locked={!can.peopleFullReading} />
            </>
          ) : sub === 'theme' ? (
            <LifeTheme chart={chart} />
          ) : (
            <WorkBest chart={chart} />
          )}
        </View>
      )}
      <View style={{ marginTop: 40, gap: 10 }}>
        {confirm ? (
          <>
            <Txt center>{t.removeAsk(p.name)}</Txt>
            <Button title={t.remove} onPress={() => { removePerson(p.id); router.back(); }} />
            <Button kind="ghost" title={t.cancel} onPress={() => setConfirm(false)} />
          </>
        ) : (
          <Button kind="ghost" title={t.remove} onPress={() => setConfirm(true)} />
        )}
      </View>
    </Screen>
  );
}
