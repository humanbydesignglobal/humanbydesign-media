// One chapter of a design, on its own page: Type & strategy, Authority, Profile, Definition,
// Centres, Channels, Planets & gates. Long chapters use small tabs; lists open the tap sheet.
// ?who=me or a person's id. Previous / Next move between chapters.
import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { priceOf } from '../../billing/store';
import { BackLink } from '../../components/BackLink';
import { useLabels } from '../../components/ChartView';
import { openTopic, TOPIC_LABELS, TOPICS, type Topic } from '../../components/DesignMenu';
import { ExplainSheet, type Pick } from '../../components/ExplainSheet';
import { GenZ } from '../../components/GenZ';
import { Lock, ReadingLock } from '../../components/Lock';
import { ProfileMore } from '../../components/ProfileMore';
import { TAB_LABELS, Tabs } from '../../components/Tabs';
import { Button, Card, Screen, Txt, useDir } from '../../components/ui';
import { CENTRES } from '../../engine/hd';
import { useApp } from '../../state/AppState';
import { C } from '../../theme';

function Para({ h, body }: { h?: string; body?: string }) {
  if (!body) return null;
  return (
    <View style={{ gap: 4, marginTop: 12 }}>
      {h ? <Txt v="label" color={C.red}>{h}</Txt> : null}
      <Txt>{body}</Txt>
    </View>
  );
}

export default function Reading() {
  const { topic, who = 'me' } = useLocalSearchParams<{ topic: Topic; who?: string }>();
  const { t, c, lang, me, people, chartOf, can } = useApp();
  const L = useLabels();
  const { row } = useDir();
  const [pick, setPick] = useState<Pick | null>(null);
  const person = who === 'me' ? me : people.find((p) => p.id === who) ?? null;
  if (!person || !TOPICS.includes(topic)) return null;
  const chart = chartOf(person);
  const X = TOPIC_LABELS[lang];
  const T = TAB_LABELS[lang];
  const unlocked = who === 'me' ? can.fullReading : can.peopleFullReading;
  const lock = (
    <Lock
      title={t.fullReading}
      text={who === 'me' ? t.fullReadingLead : t.peopleReadingLocked(person.name)}
      cta={who === 'me' ? `${t.unlock} · ${priceOf('my_chart')}` : t.unlock}
      from={who === 'me' ? 'chart' : 'people'}
    />
  );
  const i = TOPICS.indexOf(topic);
  const prev = TOPICS[i - 1], next = TOPICS[i + 1];
  const planets = c.planets as Record<string, { name: string }>;

  let title = '';
  let body: React.ReactNode = null;

  if (topic === 'type') {
    const ty = c.types[chart.type];
    const TL = L.type(chart.type);
    title = TL.name;
    body = (
      <Tabs
        key="type"
        tabs={[
          { key: 'o', label: T.overview, node: (
            <View style={{ gap: 12 }}>
              <Txt>{ty.summary}</Txt>
              <Card><Txt v="small">{t.strategy}</Txt><Txt v="medium">{TL.strategy}</Txt></Card>
              <View style={{ flexDirection: row, gap: 10 }}>
                <Card style={{ flex: 1 }}><Txt v="small">{t.signature}</Txt><Txt v="medium">{TL.signature}</Txt></Card>
                <Card style={{ flex: 1 }}><Txt v="small">{t.notSelf}</Txt><Txt v="medium">{TL.notSelf}</Txt></Card>
              </View>
              <Card dark><Txt v="hand" color={C.redDark}>{t.experiment}</Txt><Txt color={C.cream}>{ty.experiment}</Txt></Card>
            </View>
          ) },
          // Free taste: your own "Living it" is open to everyone, so the personal depth is felt before any price.
          { key: 'l', label: T.living, node: unlocked || who === 'me' ? (
            <View><Txt v="label" color={C.red}>{t.aura}</Txt><Txt style={{ marginTop: 4 }}>{ty.aura}</Txt><Para h={t.inRealLife} body={ty.strat} /><Para h={t.signals} body={ty.signs} />
              {!unlocked ? (
                <View style={{ marginTop: 20 }}>
                  <Lock
                    title={lang === 'ar' ? 'هذا مجرّد البداية' : 'This is just the start'}
                    text={lang === 'ar' ? 'قرأت للتوّ فصلًا من قراءتك. الفصول الستة الأخرى بهذا العمق، من سلطتك الداخلية إلى كل بوابة في خريطتك.' : 'You just read one chapter of your reading. The other six go this deep, from your authority to every gate in your chart.'}
                    cta={`${t.unlock} · ${priceOf('my_chart')}`}
                    from="taste"
                  />
                </View>
              ) : null}
            </View>
          ) : lock },
          { key: 'w', label: T.workLove, node: unlocked ? (
            <View><Txt v="label" color={C.red}>{t.workMoney}</Txt><Txt style={{ marginTop: 4 }}>{ty.work}</Txt><Para h={t.loveRel} body={ty.love} /><Para h={t.restH} body={ty.rest} /></View>
          ) : lock },
        ]}
      />
    );
  } else if (topic === 'authority') {
    const au = c.authorities[chart.authority];
    title = L.auth(chart.authority);
    body = (
      <Tabs
        key="auth"
        tabs={[
          { key: 'o', label: T.overview, node: <View><Txt>{au.summary}</Txt>{au.feel !== au.summary ? <Para body={au.feel} /> : null}</View> },
          { key: 'l', label: T.life, node: unlocked ? (
            <View><Txt v="label" color={C.red}>{t.authReal}</Txt><Txt style={{ marginTop: 4 }}>{au.scene}</Txt><Para h={t.authTrap} body={au.trap} /><Para h={t.authPractice} body={au.practice} /></View>
          ) : lock },
        ]}
      />
    );
  } else if (topic === 'profile') {
    title = chart.profile;
    body = <ProfileMore id={chart.profile} chart={chart} locked={!unlocked} lockName={who === 'me' ? undefined : person.name} />;
  } else if (topic === 'definition') {
    title = L.def(chart.definition);
    body = <Txt>{(c.definitions as Record<string, string>)[chart.definition]}</Txt>;
  } else if (topic === 'centres') {
    title = X.centres;
    body = (
      <View>
        <Txt v="small">{t.centresLead}</Txt>
        <View style={{ marginTop: 10, borderTopWidth: 1, borderColor: C.line }}>
          {CENTRES.map((k) => {
            const def = !!chart.defined[k];
            return (
              <Pressable key={k} onPress={() => setPick({ kind: 'centre', id: k })} style={{ flexDirection: row, alignItems: 'center', gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderColor: C.line }}>
                <View style={{ width: 12, height: 12, borderRadius: 6, borderWidth: def ? 0 : 1, borderColor: C.muted, backgroundColor: def ? C.red : 'transparent' }} />
                <View style={{ flex: 1 }}>
                  <Txt v="medium">{L.centre(k)}</Txt>
                  <Txt v="small" color={C.muted}>{(c.centres as Record<string, { does: string }>)[k]?.does}</Txt>
                </View>
                <Txt v="small">{def ? t.defined : t.open}</Txt>
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  } else if (topic === 'channels') {
    title = X.channels;
    body = (
      <View>
        <Txt v="small">{chart.channels.length ? t.channelsLead : t.noChannels}</Txt>
        <View style={{ marginTop: 10, borderTopWidth: chart.channels.length ? 1 : 0, borderColor: C.line }}>
          {chart.channels.map((ch) => (
            <Pressable key={ch.key} onPress={() => setPick({ kind: 'channel', a: ch.a, b: ch.b })} style={{ flexDirection: row, alignItems: 'center', gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderColor: C.line }}>
              <View style={{ flex: 1 }}>
                <Txt v="medium">{L.channel(ch.key)?.name}</Txt>
                <Txt v="small" color={C.muted}>{`${L.centre(ch.from)} ↔ ${L.centre(ch.to)}`}</Txt>
              </View>
              <Txt v="small" color={C.red}>{`‪${ch.key}‬`}</Txt>
            </Pressable>
          ))}
        </View>
      </View>
    );
  } else if (topic === 'gates') {
    title = X.gates;
    const side = (s: 'personality' | 'design') => (
      <View style={{ borderTopWidth: 1, borderColor: C.line }}>
        {chart[s].map((a) => (
          <Pressable key={s + a.planet} onPress={() => setPick({ kind: 'row', side: s, act: a })} style={{ flexDirection: row, alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderColor: C.line }}>
            <Txt v="small" style={{ width: 96 }}>{planets[a.planet]?.name ?? a.planet}</Txt>
            <Txt style={{ flex: 1 }}>{L.gate(a.gate)?.name}</Txt>
            <Txt v="medium" color={s === 'design' ? C.red : C.ink}>{`${a.gate}.${a.line}`}</Txt>
          </Pressable>
        ))}
      </View>
    );
    body = !unlocked ? <ReadingLock kind={who === 'me' ? 'columns' : 'other'} name={person.name} /> : (
      <Tabs
        key="gates"
        tabs={[
          { key: 'p', label: t.personality, node: side('personality') },
          { key: 'd', label: t.design, node: side('design') },
        ]}
      />
    );
  }

  return (
    <Screen>
      <BackLink />
      <Txt v="label" style={{ marginTop: 10 }}>{`${i + 1}/${TOPICS.length} · ${X[topic]}${who === 'me' ? '' : ` · ${person.name}`}`}</Txt>
      <Txt v="display" style={{ fontSize: 36, lineHeight: lang === 'ar' ? 54 : 40, marginTop: 4 }}>{title}</Txt>
      <GenZ term={topic} side="end" rot={-4} />
      <View style={{ marginTop: 8 }}>{body}</View>
      <View style={{ flexDirection: row, gap: 10, marginTop: 30 }}>
        {prev ? <View style={{ flex: 1 }}><Button kind="ghost" title={`${X.prev}: ${X[prev]}`} onPress={() => openTopic(prev, who, true)} /></View> : null}
        {next ? <View style={{ flex: 1 }}><Button title={`${X.next}: ${X[next]}`} onPress={() => openTopic(next, who, true)} /></View> : null}
      </View>
      <ExplainSheet chart={chart} pick={pick} onClose={() => setPick(null)} locked={!unlocked} lockName={who === 'me' ? undefined : person.name} />
    </Screen>
  );
}
