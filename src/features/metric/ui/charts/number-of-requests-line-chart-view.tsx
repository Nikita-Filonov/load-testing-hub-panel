import { BaseLineChart } from '@/shared/ui/charts/base-line-chart';
import { BaseChartView } from '@/shared/ui/charts/base-chart-view';
import { FC } from 'react';
import { mapChartYAxisData, timeValueFormatter } from '@/entities/metric/lib/charts/utils';
import { NumberOfRequests } from '@/entities/metric/types/number-of-requests';
import { ChartType } from '@/entities/preferences/types/chart-settings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/chart-settings-menu';
import { Datetime } from '@/shared/types/datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/hooks';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/chart-time-range-slider';

type NumberOfRequestsLineChartViewProps = {
  type:
    ChartType.MethodResultsHistoryNumberOfRequestsLineChart | ChartType.LoadTestResultsHistoryNumberOfRequestsLineChart;
  data: (NumberOfRequests & Datetime)[];
  loading: boolean;
};

export const NumberOfRequestsLineChartView: FC<NumberOfRequestsLineChartViewProps> = ({ type, data, loading }) => {
  const { range, setRange, filteredData, datetimeData } = useChartRangeData({ data });

  const settings = useSelector((state: ReduxState) => state.core.chartSettings[type]);

  return (
    <BaseChartView
      title={'Total number of requests'}
      loading={loading}
      actions={[{ content: <ChartSettingsMenu type={type} /> }]}
    >
      <BaseLineChart
        xAxis={[{ data: datetimeData, scaleType: 'time', valueFormatter: timeValueFormatter }]}
        yAxis={mapChartYAxisData<NumberOfRequests>({ data: filteredData, settings })}
      />
      <ChartTimeRangeSlider data={data} range={range} onRange={setRange} />
    </BaseChartView>
  );
};
