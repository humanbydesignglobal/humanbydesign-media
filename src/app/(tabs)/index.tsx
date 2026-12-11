import React, { useMemo } from 'react';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { IconGear } from '../../components/icons';
import { useLabels } from '../../components/ChartView';
import { Lock } from '../../components/Lock';
import { MorningAsk } from '../../components/MorningCard';
import { SkyToday } from '../../components/SkyToday';
import { TypeSeal } from '../../components/TypeSeal';
import { Card, Section, Screen, Txt, useDir } from '../../components/ui';
import { GenZ } from '../../components/GenZ';
import { AUTH_CHECK, PRACTICES } from '../../content/daily';
import { SUN_WEEK } from '../../content/sun-week';
import { transits } from '../../engine/hd';
import { useApp } from '../../state/AppState';
import { C } from '../../theme';

const dayOfYear = (d: Date) => Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 86400000);

export default function Today() {
  const { me, t, lang, chartOf, can } = useApp();
  const L = useLabels();
  const { row: rowDir } = useDir();
  const now = useMemo(() => new Date(), []);
  const chart = me ? chartOf(me) : null;
  if (!me || !chart) return null;

  const hour = now.getHours();
  const hello = hour >= 5 && hour < 12 ? t.goodMorning : hour >= 12 && hour < 18 ? t.goodAfternoon : t.goodEvening;
  const list = PRACTICES[lang][chart.type];
  const p = list[dayOfYear(now) % list.length];
  const sunGate = transits(now).find((a) => a.planet === 'Sun')?.gate ?? 1;
  const sunName = L.gate(sunGate)?.name ?? '';
  const dateStr = now.toLocaleDateString(lang === 'ar' ? 'ar-LB' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <Screen>
      <View style={{ flexDirection: rowDir, alignItems: 'center', justifyContent: 'space-between' }}>
        <Txt v="small">{dateStr}</Txt>
        <Pressable onPress={() => router.push('/settings')} hitSlop={12} accessibilityRole="button" accessibilityLabel={t.settingsA11y} style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' }}>
          <IconGear color={C.ink} />
        </Pressable>
      </View>
      <Txt v="display" style={{ marginTop: 6 }}>{hello}{lang === 'ar' ? '،' : ','}</Txt>
      <Txt v="hand" style={{ marginTop: 2 }}>{me.name}</Txt>
      <GenZ k="today" side="end" rot={-6} style={{ marginTop: -30 }} />
      <MorningAsk />

      <Section label={t.todayFor}>
        {can.dailyTips ? (
          <Card dark style={{ paddingVertical: 26, gap: 14 }}>
            <View style={{ flexDirection: rowDir, alignItems: 'center', gap: 10 }}>
              <TypeSeal type={chart.type} size={34} />
              <Txt v="label" color={C.redDark}>{L.type(chart.type).name}</Txt>
            </View>
            <Txt v="italic" color={C.cream} style={{ fontSize: 26, lineHeight: lang === 'ar' ? 42 : 32 }}>{p.title}</Txt>
            <Txt color={C.cream} style={{ opacity: 0.92 }}>{p.body}</Txt>
            <View style={{ borderTopWidth: 1, borderColor: 'rgba(244,238,230,0.18)', paddingTop: 14, gap: 4 }}>
              <Txt v="label" color={C.redDark}>{t.experiment}</Txt>
              <Txt color={C.cream}>{p.tryThis}</Txt>
            </View>
            <View style={{ gap: 4 }}>
              <Txt v="label" color={C.redDark}>{t.sitWith}</Txt>
              <Txt v="italic" color={C.cream} style={{ fontSize: 19, lineHeight: lang === 'ar' ? 32 : 26 }}>{p.ask}</Txt>
            </View>
            <View style={{ borderTopWidth: 1, borderColor: 'rgba(244,238,230,0.18)', paddingTop: 14, gap: 4 }}>
              <Txt v="label" color={C.redDark}>{lang === 'ar' ? `شمس هذا الأسبوع · البوابة ${sunGate}، ${sunName}` : `This week's Sun · Gate ${sunGate}, ${sunName}`}</Txt>
              <Txt color={C.cream} style={{ opacity: 0.92 }}>{SUN_WEEK[sunGate][lang]}</Txt>
            </View>
          </Card>
        ) : (
          <Lock text={t.tipsLocked} cta={t.managePlan} from="daily" />
        )}
      </Section>

      {can.dailyTips ? (
        <Section label={t.authCheck} title={L.auth(chart.authority)}>
          <Txt>{AUTH_CHECK[lang][chart.authority]}</Txt>
        </Section>
      ) : null}

      <SkyToday chart={chart} now={now} compact locked={!can.dailyTips} />
    </Screen>
  );
}
