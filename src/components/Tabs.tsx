// Small tabs so long explanations are read one short part at a time (Cici, 1 Dec 2026:
// "i dont want an infinite scroll in the app ... easy to navigate but also not overwhelming").
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { C } from '../theme';
import { Txt, useDir } from './ui';

export type TabDef = { key: string; label: string; node: React.ReactNode };

export function Tabs({ tabs, initial }: { tabs: TabDef[]; initial?: string }) {
  const { row } = useDir();
  const list = tabs.filter((t) => t.node);
  const [k, setK] = useState(initial && list.some((t) => t.key === initial) ? initial : list[0]?.key);
  const cur = list.find((t) => t.key === k) ?? list[0];
  if (!cur) return null;
  return (
    <View>
      {list.length > 1 ? (
        <View style={{ flexDirection: row, backgroundColor: C.paper2, borderRadius: 999, padding: 4, marginTop: 12 }}>
          {list.map((t) => (
            <Pressable
              key={t.key}
              onPress={() => setK(t.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: cur.key === t.key }}
              style={{ flex: 1, minHeight: 40, borderRadius: 999, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, backgroundColor: cur.key === t.key ? C.esp : 'transparent' }}
            >
              <Txt v="medium" center color={cur.key === t.key ? C.cream : C.ink} style={{ fontSize: 12.5, lineHeight: 16 }}>{t.label}</Txt>
            </Pressable>
          ))}
        </View>
      ) : null}
      <View style={{ marginTop: 14 }}>{cur.node}</View>
    </View>
  );
}

export const TAB_LABELS = {
  en: { you: 'For you', meaning: 'Meaning', life: 'In life', planet: 'Planet', overview: 'Overview', living: 'Living it', workLove: 'Work & love', others: 'With others' },
  ar: { you: 'لك', meaning: 'المعنى', life: 'في الحياة', planet: 'الكوكب', overview: 'لمحة', living: 'كيف تعيشه', workLove: 'العمل والحب', others: 'مع الآخرين' },
};
