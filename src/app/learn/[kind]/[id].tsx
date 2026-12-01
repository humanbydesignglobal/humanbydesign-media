import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { BackLink } from '../../../components/BackLink';
import { useLabels } from '../../../components/ChartView';
import { Listen } from '../../../components/Listen';
import { TypeSeal } from '../../../components/TypeSeal';
import { Button, Card, Pill, Screen, Txt, useDir } from '../../../components/ui';
import { CENTRE_LABELS, TYPE_LABELS, WITH_TYPE } from '../../../content/extra';
import { GateDetail } from '../../../components/GateDetail';
import { TAB_LABELS, Tabs } from '../../../components/Tabs';
import { ProfileMore } from '../../../components/ProfileMore';
import { CentreMore } from '../../../components/CentreMore';
import { ChannelMore } from '../../../components/ChannelMore';
import { LESSONS } from '../../../content/lessons';
import type { Kind } from '../../../content/library';
import { GATE_CENTRE, type AuthorityId, type CentreId, type TypeId } from '../../../engine/hd';
import { useApp } from '../../../state/AppState';
import { C } from '../../../theme';

const go = (kind: Kind, id: string) => router.push({ pathname: '/learn/[kind]/[id]', params: { kind, id } });

export default function LearnEntry() {
  const { kind, id } = useLocalSearchParams<{ kind: Kind; id: string }>();
  return (
    <Screen>
      <BackLink />
      <View style={{ marginTop: 10 }}>
        {kind === 'lesson' ? <LessonView id={id} /> : null}
        {kind === 'type' ? <TypeView id={id as TypeId} /> : null}
        {kind === 'authority' ? <AuthView id={id as AuthorityId} /> : null}
        {kind === 'centre' ? <CentreView id={id as CentreId} /> : null}
        {kind === 'profile' ? <ProfileView id={id} /> : null}
        {kind === 'channel' ? <ChannelView id={id} /> : null}
        {kind === 'gate' ? <GateView id={Number(id)} /> : null}
      </View>
    </Screen>
  );
}

function YoursPill({ show }: { show: boolean }) {
  const { t } = useApp();
  return show ? <View style={{ flexDirection: 'row', marginTop: 4 }}><Pill text={t.yoursL} red /></View> : null;
}

function useMine() {
  const { me, chartOf } = useApp();
  return me ? chartOf(me) : null;
}

/** Personal tabs on Learn pages open with Silver, Gold or My Chart. */
function useLocked() {
  const { can } = useApp();
  return !can.fullReading;
}

function LessonView({ id }: { id: string }) {
  const { t, lang, learned, markLearned } = useApp();
  const list = LESSONS[lang];
  const i = list.findIndex((l) => l.id === id);
  const l = list[i];
  if (!l) return null;
  const next = list[i + 1];
  return (
    <View style={{ gap: 14 }}>
      <Txt v="label">{`${t.startHere} · ${i + 1}/${list.length}`}</Txt>
      <Txt v="display" style={{ fontSize: 40, lineHeight: lang === 'ar' ? 60 : 42 }}>{l.title}</Txt>
      <Txt v="hand">{l.note}</Txt>
      <Listen voiceKey={`${lang}/lesson-${l.id}`} />
      {l.body.map((p, k) => <Txt key={k} style={{ fontSize: 17.5, lineHeight: lang === 'ar' ? 31 : 28 }}>{p}</Txt>)}
      <Card dark style={{ marginTop: 6 }}>
        <Txt v="hand" color={C.redDark}>{t.experiment}</Txt>
        <Txt color={C.cream}>{l.tryThis}</Txt>
      </Card>
      <View style={{ gap: 10, marginTop: 10 }}>
        {!learned.includes(l.id) ? <Button title={t.markDone} onPress={() => markLearned(l.id)} /> : null}
        {next ? (
          <Button
            kind={learned.includes(l.id) ? 'solid' : 'ghost'}
            title={`${t.nextLesson}: ${next.title}`}
            onPress={() => { markLearned(l.id); router.replace({ pathname: '/learn/[kind]/[id]', params: { kind: 'lesson', id: next.id } }); }}
          />
        ) : null}
      </View>
    </View>
  );
}

function TypeView({ id }: { id: TypeId }) {
  const { t, lang, c } = useApp();
  const mine = useMine();
  const T = TYPE_LABELS[lang][id];
  const x = c.types[id];
  const { row } = useDir();
  return (
    <View>
      <View style={{ flexDirection: row, alignItems: 'center', gap: 14 }}>
        <TypeSeal type={id} size={80} />
        <View style={{ flex: 1 }}>
          <Txt v="display" style={{ fontSize: 38, lineHeight: lang === 'ar' ? 56 : 40 }}>{T.name}</Txt>
          <Txt v="italic" color={C.muted}>{T.gift}</Txt>
        </View>
      </View>
      <YoursPill show={mine?.type === id} />
      <Tabs
        tabs={[
          { key: 'o', label: TAB_LABELS[lang].overview, node: (
            <View style={{ gap: 12 }}>
              <Txt>{x.summary}</Txt>
              <View style={{ flexDirection: row, gap: 10, flexWrap: 'wrap' }}>
                <Card style={{ flex: 1, minWidth: 140 }}><Txt v="small">{t.strategyL}</Txt><Txt v="medium">{T.strategy}</Txt></Card>
                <Card style={{ flex: 1, minWidth: 140 }}><Txt v="small">{t.signatureL}</Txt><Txt v="medium">{T.signature}</Txt></Card>
                <Card style={{ flex: 1, minWidth: 140 }}><Txt v="small">{t.notSelfL}</Txt><Txt v="medium">{T.notSelf}</Txt></Card>
              </View>
            </View>
          ) },
          { key: 'a', label: TAB_LABELS[lang].living, node: (
            <View style={{ gap: 12 }}>
              <Txt v="label" color={C.red}>{t.auraL}</Txt>
              <Txt>{x.aura}</Txt>
              <Card dark><Txt v="hand" color={C.redDark}>{t.experiment}</Txt><Txt color={C.cream}>{x.experiment}</Txt></Card>
            </View>
          ) },
          { key: 'w', label: TAB_LABELS[lang].others, node: <Txt>{WITH_TYPE[lang][id]}</Txt> },
        ]}
      />
    </View>
  );
}

function AuthView({ id }: { id: AuthorityId }) {
  const { c } = useApp();
  const L = useLabels();
  const mine = useMine();
  const a = c.authorities[id];
  return (
    <View style={{ gap: 14 }}>
      <Txt v="display" style={{ fontSize: 38 }}>{L.auth(id)}</Txt>
      <YoursPill show={mine?.authority === id} />
      <Txt>{a.summary}</Txt>
      {a.feel && a.feel !== a.summary ? <Txt>{a.feel}</Txt> : null}
    </View>
  );
}

function CentreView({ id }: { id: CentreId }) {
  const locked = useLocked();
  const { t, lang } = useApp();
  const mine = useMine();
  return (
    <View style={{ gap: 10 }}>
      <Txt v="display" style={{ fontSize: 38 }}>{CENTRE_LABELS[lang][id]}</Txt>
      {mine ? <View style={{ flexDirection: 'row' }}><Pill text={`${t.yoursL}: ${mine.defined[id] ? t.defined : t.open}`} red /></View> : null}
      <CentreMore id={id} chart={mine} locked={locked} />
    </View>
  );
}

function ProfileView({ id }: { id: string }) {
  const locked = useLocked();
  const mine = useMine();
  return (
    <View style={{ gap: 10 }}>
      <Txt v="display" style={{ fontSize: 44 }}>{id}</Txt>
      <YoursPill show={mine?.profile === id} />
      <ProfileMore id={id} chart={mine} locked={locked} />
    </View>
  );
}

function ChannelView({ id }: { id: string }) {
  const locked = useLocked();
  const L = useLabels();
  const mine = useMine();
  const ch = L.channel(id);
  const [a, b] = id.split('-').map(Number);
  return (
    <View style={{ gap: 10 }}>
      <Txt v="label">{`\u202A${id}\u202C`}</Txt>
      <Txt v="display" style={{ fontSize: 38 }}>{ch.name}</Txt>
      <YoursPill show={!!mine?.channels.some((x) => x.key === id)} />
      <ChannelMore id={id} chart={mine} locked={locked} />
      <View style={{ gap: 10, marginTop: 20 }}>
        {[a, b].map((g) => <GateLink key={g} g={g} />)}
      </View>
    </View>
  );
}

function GateView({ id }: { id: number }) {
  const locked = useLocked();
  const { t, lang } = useApp();
  const L = useLabels();
  const mine = useMine();
  const x = L.gate(id);
  return (
    <View style={{ gap: 10 }}>
      <Txt v="label">{`${t.gate} ${id}`}</Txt>
      <Txt v="display" style={{ fontSize: 38 }}>{x?.name}</Txt>
      <YoursPill show={!!mine?.gates.includes(id)} />
      <Txt v="small">{t.inCentre(CENTRE_LABELS[lang][GATE_CENTRE[id]])}</Txt>
      <GateDetail gate={id} chart={mine} locked={locked} onChannel={(k) => go('channel', k)} />
    </View>
  );
}

function GateLink({ g }: { g: number }) {
  const { t } = useApp();
  const L = useLabels();
  const x = L.gate(g);
  return (
    <Card onPress={() => go('gate', String(g))}>
      <Txt v="medium">{`${t.gate} ${g} · ${x?.name}`}</Txt>
      <Txt v="small" numberOfLines={2}>{x?.text}</Txt>
    </Card>
  );
}
