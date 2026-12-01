// Today's sky in full, opened from the compact summary on Today.
import React, { useMemo } from 'react';
import { BackLink } from '../components/BackLink';
import { SkyToday } from '../components/SkyToday';
import { ReadingLock } from '../components/Lock';
import { Screen } from '../components/ui';
import { useApp } from '../state/AppState';

export default function Sky() {
  const { me, chartOf, can } = useApp();
  const now = useMemo(() => new Date(), []);
  if (!me) return null;
  return (
    <Screen>
      <BackLink />
      {can.dailyTips ? <SkyToday chart={chartOf(me)} now={now} /> : <ReadingLock kind="sky" />}
    </Screen>
  );
}
