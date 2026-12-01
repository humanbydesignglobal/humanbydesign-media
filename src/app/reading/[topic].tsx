// One chapter of a design, on its own page: Type & strategy, Authority, Profile, Definition,
// Centres, Channels, Planets & gates. ?who=me or a person's id. Previous / Next move between chapters.
// (Inside the app the chapters are tabs on My chart and on a person's page; this page stays for links.)
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { BackLink } from '../../components/BackLink';
import { openTopic, TOPIC_LABELS, TOPICS, type Topic } from '../../components/DesignMenu';
import { TopicBody } from '../../components/TopicBody';
import { Button, Screen, Txt, useDir } from '../../components/ui';
import { useApp } from '../../state/AppState';

export default function Reading() {
  const { topic, who = 'me' } = useLocalSearchParams<{ topic: Topic; who?: string }>();
  const { lang, me, people, chartOf } = useApp();
  const { row } = useDir();
  const person = who === 'me' ? me : people.find((p) => p.id === who) ?? null;
  if (!person || !TOPICS.includes(topic)) return null;
  const chart = chartOf(person);
  const X = TOPIC_LABELS[lang];
  const i = TOPICS.indexOf(topic);
  const prev = TOPICS[i - 1], next = TOPICS[i + 1];
  return (
    <Screen>
      <BackLink />
      <Txt v="label" style={{ marginTop: 10 }}>{`${i + 1}/${TOPICS.length} · ${X[topic]}${who === 'me' ? '' : ` · ${person.name}`}`}</Txt>
      <TopicBody key={topic} chart={chart} topic={topic} who={who} personName={person.name} />
      <View style={{ flexDirection: row, gap: 10, marginTop: 30 }}>
        {prev ? <View style={{ flex: 1 }}><Button kind="ghost" title={`${X.prev}: ${X[prev]}`} onPress={() => openTopic(prev, who, true)} /></View> : null}
        {next ? <View style={{ flex: 1 }}><Button title={`${X.next}: ${X[next]}`} onPress={() => openTopic(next, who, true)} /></View> : null}
      </View>
    </Screen>
  );
}
