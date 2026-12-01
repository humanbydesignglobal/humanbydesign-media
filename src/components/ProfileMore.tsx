// The deeper profile sections: life angle, work, love, living it well, and one thing to try.
import React from 'react';
import { View } from 'react-native';
import { ANGLE_TEXT, PROFILE_ANGLE, PROFILES_DEEP } from '../content/profiles-deep';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { Txt } from './ui';

const X = {
  en: { angle: 'Your life angle', work: 'Work and purpose', love: 'Love and friendship', live: 'Living it well', try: 'Try this' },
  ar: { angle: 'زاوية حياتك', work: 'الشغل والهدف', love: 'الحبّ والصداقة', live: 'كيف تعيشه منيح', try: 'جرّب' },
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

export function ProfileMore({ id }: { id: string }) {
  const { lang } = useApp();
  const x = X[lang];
  const d = PROFILES_DEEP[lang][id];
  const angle = PROFILE_ANGLE[id] ? ANGLE_TEXT[lang][PROFILE_ANGLE[id]] : null;
  return (
    <View>
      {angle ? <Block h={`${x.angle}: ${angle.name}`} body={angle.text} /> : null}
      <Block h={x.work} body={d?.work} />
      <Block h={x.love} body={d?.love} />
      <Block h={x.live} body={d?.live} />
      <Block h={x.try} body={d?.try} italic />
    </View>
  );
}
