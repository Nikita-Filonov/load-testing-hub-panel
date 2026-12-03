import { BaseChartView } from '@/shared/ui/charts/BaseChartView';
import { FC } from 'react';
import { mapChartYAxisData, timeValueFormatter } from '@/entities/metric/lib/charts/Utils';
import { RequestsPerSecond } from '@/entities/metric/types/RequestsPerSecond';
import { BaseLineChart } from '@/shared/ui/charts/BaseLineChart';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/ChartSettingsMenu';
import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { Datetime } from '@/shared/types/Datetime';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/ChartTimeRangeSlider';
import { useChartRangeData } from '@/entities/metric/lib/charts/Hooks';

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
