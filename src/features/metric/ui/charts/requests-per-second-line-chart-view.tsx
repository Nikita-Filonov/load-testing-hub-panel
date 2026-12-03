import { BaseChartView } from '@/shared/ui/charts/base-chart-view';
import { FC } from 'react';
import { mapChartYAxisData, timeValueFormatter } from '@/entities/metric/lib/charts/utils';
import { RequestsPerSecond } from '@/entities/metric/types/requests-per-second';
import { BaseLineChart } from '@/shared/ui/charts/base-line-chart';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/chart-settings-menu';
import { ChartType } from '@/entities/preferences/types/chart-settings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { Datetime } from '@/shared/types/datetime';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/chart-time-range-slider';
import { useChartRangeData } from '@/entities/metric/lib/charts/hooks';

type RequestsPerSecondLineChartViewProps = {
  type:
    | ChartType.MethodResultsHistoryRequestsPerSecondLineChart
    | ChartType.LoadTestResultsHistoryRequestsPerSecondLineChart;
  data: (RequestsPerSecond & Datetime)[];
  loading: boolean;
};

export const RequestsPerSecondLineChartView: FC<RequestsPerSecondLineChartViewProps> = ({ type, data, loading }) => {
  const { range, setRange, filteredData, datetimeData } = useChartRangeData({ data });

  const settings = useSelector((state: ReduxState) => state.core.chartSettings[type]);

  return (
    <BaseChartView
      title={'Total requests per second'}
      loading={loading}
      actions={[{ content: <ChartSettingsMenu type={type} /> }]}
    >
      <BaseLineChart
        xAxis={[{ data: datetimeData, scaleType: 'time', valueFormatter: timeValueFormatter }]}
        yAxis={mapChartYAxisData<RequestsPerSecond>({ data: filteredData, settings })}
      />
      <ChartTimeRangeSlider data={data} range={range} onRange={setRange} />
    </BaseChartView>
  );
};
