import React, { useState } from 'react';
import { ChartBody, ChartHeader } from '../../components/ChartView';
import { TOPICS, type Topic } from '../../components/DesignMenu';
import { LifeTheme, Segmented, WorkBest, useChartTabs, type ChartTab } from '../../components/Purpose';
import { TopicBody } from '../../components/TopicBody';
import { Screen } from '../../components/ui';
import { useApp } from '../../state/AppState';

// Every chapter of the design is its own tab here, like Life theme and How you work best (Cici, 1 Dec 2026).
export default function MyChart() {
  const { me, chartOf } = useApp();
  const tabs = useChartTabs();
  const [tab, setTab] = useState<ChartTab>('design');
  if (!me) return null;
  const chart = chartOf(me);
  return (
    <Screen>
      <ChartHeader chart={chart} name={me.name} />
      <Segmented value={tab} options={tabs} onChange={setTab} />
      {tab === 'design' ? (
        <ChartBody chart={chart} menu={false} />
      ) : tab === 'theme' ? (
        <LifeTheme chart={chart} />
      ) : tab === 'work' ? (
        <WorkBest chart={chart} />
      ) : TOPICS.includes(tab as Topic) ? (
        <TopicBody key={tab} chart={chart} topic={tab as Topic} who="me" personName={me.name} />
      ) : null}
    </Screen>
  );
}
