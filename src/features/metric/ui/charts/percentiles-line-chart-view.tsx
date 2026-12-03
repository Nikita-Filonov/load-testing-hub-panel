import { Percentiles } from '@/entities/metric/types/percentiles';
import { BaseChartView } from '@/shared/ui/charts/base-chart-view';
import { BaseLineChart } from '@/shared/ui/charts/base-line-chart';
import { mapChartYAxisData, msValueFormatter, timeValueFormatter } from '@/entities/metric/lib/charts/utils';
import { FC } from 'react';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/chart-settings-menu';
import { ChartType } from '@/entities/preferences/types/chart-settings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { Datetime } from '@/shared/types/datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/hooks';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/chart-time-range-slider';

type PercentilesLineChartViewProps = {
  type: ChartType.MethodResultsHistoryPercentilesLineChart | ChartType.LoadTestResultsHistoryPercentilesLineChart;
  data: (Percentiles & Datetime)[];
  title: string;
  loading: boolean;
};

export const PercentilesLineChartView: FC<PercentilesLineChartViewProps> = ({ type, data, title, loading }) => {
  const { range, setRange, filteredData, datetimeData } = useChartRangeData({ data });

  const settings = useSelector((state: ReduxState) => state.core.chartSettings[type]);

  return (
    <BaseChartView title={title} loading={loading} actions={[{ content: <ChartSettingsMenu type={type} /> }]}>
      <BaseLineChart
        xAxis={[{ data: datetimeData, scaleType: 'time', valueFormatter: timeValueFormatter }]}
        yAxis={mapChartYAxisData<Percentiles>({ data: filteredData, settings, valueFormatter: msValueFormatter })}
      />
      <ChartTimeRangeSlider data={data} range={range} onRange={setRange} />
    </BaseChartView>
  );
};
