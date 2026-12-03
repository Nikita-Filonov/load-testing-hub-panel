import { BaseLineChart } from '@/shared/ui/charts/BaseLineChart';
import { BaseChartView } from '@/shared/ui/charts/BaseChartView';
import { FC } from 'react';
import { mapChartYAxisData, timeValueFormatter } from '@/entities/metric/lib/charts/Utils';
import { NumberOfRequests } from '@/entities/metric/types/NumberOfRequests';
import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/ChartSettingsMenu';
import { Datetime } from '@/shared/types/Datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/Hooks';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/ChartTimeRangeSlider';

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
