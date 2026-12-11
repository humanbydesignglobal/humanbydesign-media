import React, { useEffect, useState } from 'react';
import { noteChartVisit } from '../../notify/review';
import { ChartBody, ChartHeader } from '../../components/ChartView';
import { LifeTheme, Segmented, WorkBest, useChartTabs, type ChartTab } from '../../components/Purpose';
import { Screen } from '../../components/ui';
import { useApp } from '../../state/AppState';

export default function MyChart() {
  const { me, chartOf, can } = useApp();
  const tabs = useChartTabs();
  const [tab, setTab] = useState<ChartTab>('design');
  useEffect(() => { noteChartVisit(); }, []);
  if (!me) return null;
  const chart = chartOf(me);
  return (
    <Screen>
      <ChartHeader chart={chart} name={me.name} unsure={me.timeUnsure} />
      <Segmented value={tab} options={tabs} onChange={setTab} />
      {tab === 'design' ? (
        <>
          <ChartBody chart={chart} locked={!can.fullReading} />
        </>
      ) : tab === 'theme' ? (
        <LifeTheme chart={chart} />
      ) : (
        <WorkBest chart={chart} />
      )}
    </Screen>
  );
}
