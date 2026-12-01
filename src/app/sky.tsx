// Today's sky in full, opened from the compact summary on Today.
import React, { useMemo } from 'react';
import { BackLink } from '../components/BackLink';
import { SkyToday } from '../components/SkyToday';
import { Screen } from '../components/ui';
import { useApp } from '../state/AppState';

export default function Sky() {
  const { me, chartOf } = useApp();
  const now = useMemo(() => new Date(), []);
  if (!me) return null;
  return (
    <Screen>
      <BackLink />
      <SkyToday chart={chartOf(me)} now={now} />
    </Screen>
  );
}
