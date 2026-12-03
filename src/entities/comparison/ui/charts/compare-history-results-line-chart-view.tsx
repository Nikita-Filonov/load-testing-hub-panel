import { useMemo, useState } from 'react';
import { alignHistory } from '@/entities/comparison/lib/align-history';
import type { CompareResultsHistory } from '@/entities/comparison/types/compare-results-history';
import { sliceRangeData, timeValueFormatter } from '@/entities/metric/lib/charts/utils';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/chart-time-range-slider';
import { BaseLineChart } from '@/shared/ui/charts/base-line-chart';
import type { LineChartYAxis } from '@/shared/ui/charts/models';

type Props<K extends string> = {
  data: CompareResultsHistory<Partial<Record<K, number>>>[];
  metric: K;
} & Pick<LineChartYAxis, 'valueFormatter'>;

export function CompareResultsHistoryLineChartView<K extends string>({ data, metric, valueFormatter }: Props<K>) {
  const { timeline, series } = useMemo(() => alignHistory(data), [data]);
  const [selection, setSelection] = useState<{ timeline: typeof timeline; range: number[] }>();
  const range = selection?.timeline === timeline ? selection.range : [0, timeline.length - 1];
  const visible = sliceRangeData({ data: timeline, range });

  return (
    <>
      <BaseLineChart
        xAxis={[
          {
            data: visible.map((point) => new Date(point.datetime)),
            scaleType: 'time',
            valueFormatter: timeValueFormatter
          }
        ]}
        yAxis={series.map(({ title, samples }) => ({
          label: title,
          data: visible.map(({ elapsed }) => samples.get(elapsed)?.[metric] ?? null),
          connectNulls: true,
          valueFormatter
        }))}
      />
      {timeline.length > 1 && (
        <ChartTimeRangeSlider data={timeline} range={range} onRange={(range) => setSelection({ timeline, range })} />
      )}
    </>
  );
}
