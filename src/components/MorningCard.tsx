// The gentle ask on Today ("A little note each morning?") and the on/off row in Me.
import React, { useEffect, useState } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { askToNotify, notifyStatus, type NotifyStatus } from '../notify/morning';
import { useApp } from '../state/AppState';
import { C } from '../theme';
import { Button, Card, Txt, useDir } from './ui';

function useNotifyStatus() {
  const [s, setS] = useState<NotifyStatus | null>(null);
  useEffect(() => { notifyStatus().then(setS); }, []);
  return [s, setS] as const;
}

/** Shown once on Today, until they answer. */
export function MorningAsk() {
  const { t, morning, setMorning } = useApp();
  const { row } = useDir();
  const [status] = useNotifyStatus();
  if (morning !== null || !status || status === 'unsupported') return null;
  return (
    <Card style={{ marginTop: 22, gap: 10 }}>
      <Txt v="title" style={{ fontSize: 24, lineHeight: 32 }}>{t.morningAskTitle}</Txt>
      <Txt>{t.morningAskBody}</Txt>
      <View style={{ flexDirection: row, gap: 10, marginTop: 4 }}>
        <View style={{ flex: 1 }}>
          <Button title={t.morningYes} onPress={async () => setMorning(await askToNotify())} />
        </View>
        <View style={{ flex: 1 }}>
          <Button kind="ghost" title={t.morningNo} onPress={() => setMorning(false)} />
        </View>
      </View>
    </Card>
  );
}

/** On/off switch in Me (settings). */
export function MorningSetting() {
  const { t, morning, setMorning } = useApp();
  const { row } = useDir();
  const [status, setStatus] = useNotifyStatus();
  if (!status || status === 'unsupported') return null;
  const on = !!morning && status === 'granted';
  const toggle = async () => {
    if (on) return setMorning(false);
    const ok = await askToNotify();
    setStatus(await notifyStatus());
    setMorning(ok);
  };
  return (
    <>
      <Txt v="label" style={{ marginTop: 30, marginBottom: 12 }}>{t.morningLabel}</Txt>
      <Card style={{ gap: 8 }}>
        <View style={{ flexDirection: row, alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <Txt style={{ flex: 1 }}>{t.morningHint}</Txt>
          <Pressable
            onPress={toggle}
            accessibilityRole="switch"
            accessibilityState={{ checked: on }}
            accessibilityLabel={t.morningLabel}
            style={{ minWidth: 76, height: 40, borderRadius: 999, borderWidth: 1, borderColor: on ? C.esp : C.line, backgroundColor: on ? C.esp : C.card, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14 }}
          >
            <Txt v="medium" color={on ? C.cream : C.ink}>{on ? t.morningOn : t.morningOff}</Txt>
          </Pressable>
        </View>
        {status === 'denied' ? (
          <>
            <Txt v="small">{t.morningDenied}</Txt>
            <Pressable onPress={() => Linking.openSettings()}>
              <Txt v="medium" color={C.red}>{t.openSettings}</Txt>
            </Pressable>
          </>
        ) : null}
      </Card>
    </>
  );
}
