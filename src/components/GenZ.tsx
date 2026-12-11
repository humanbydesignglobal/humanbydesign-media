// The red handwritten Gen Z notes from the Instagram grid, now in the app
// (Cici, 5 Dec 2026: "i want to add the handwritten gen z comments to the app also").
// Short, lowercase, in brackets, knowing. Crisp: no glow or blur. Each screen gets
// its own spot and tilt so they never look like a fixed strip.
import React from 'react';
import { Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useApp } from '../state/AppState';
import { NOTES, TERM_NOTES, TYPE_NOTES, type NoteKey, type TermKey } from '../content/genz';
import type { TypeId } from '../engine/hd';
import { C, F } from '../theme';

type Side = 'start' | 'center' | 'end';

export function GenZ({ k, term, type, side = 'end', rot = -4, dark, style, size }: {
  k?: NoteKey; term?: TermKey; type?: TypeId; side?: Side; rot?: number; dark?: boolean;
  style?: StyleProp<ViewStyle>; size?: number;
}) {
  const { lang, rtl } = useApp();
  const pair = type ? TYPE_NOTES[type] : term ? TERM_NOTES[term] : k ? NOTES[k] : null;
  if (!pair) return null;
  const ar = lang === 'ar';
  const txt = `(${ar ? pair.ar : pair.en})`;
  // In Arabic the page runs right to left, so 'start' sits on the right.
  const self = side === 'center' ? 'center' : (side === 'start') !== rtl ? 'flex-start' : 'flex-end';
  return (
    <View pointerEvents="none" style={[{ alignSelf: self, transform: [{ rotate: `${ar ? -rot : rot}deg` }], marginVertical: 2 }, style]}>
      <Text
        numberOfLines={1}
        style={{
          fontFamily: ar ? F.arHand : F.hand,
          fontSize: size ?? (ar ? 21 : 29),
          lineHeight: ar ? 34 : 30,
          color: dark ? C.redDark : C.red,
          paddingHorizontal: 5,
          writingDirection: ar ? 'rtl' : 'ltr',
        }}
      >
        {txt}
      </Text>
    </View>
  );
}
