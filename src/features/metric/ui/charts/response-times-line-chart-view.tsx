import { BaseLineChart } from '@/shared/ui/charts/base-line-chart';
import { BaseChartView } from '@/shared/ui/charts/base-chart-view';
import { FC } from 'react';
import { mapChartYAxisData, msValueFormatter, timeValueFormatter } from '@/entities/metric/lib/charts/utils';
import { ResponseTimes } from '@/entities/metric/types/response-times';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/chart-settings-menu';
import { ChartType } from '@/entities/preferences/types/chart-settings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { Datetime } from '@/shared/types/datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/hooks';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/chart-time-range-slider';
import { MetricGroup } from '@/entities/metric/types/base';

type ResponseTimesLineChartViewProps = {
  type: ChartType.MethodResultsHistoryResponseTimesLineChart | ChartType.LoadTestResultsHistoryResponseTimesLineChart;
  data: (ResponseTimes & Datetime)[];
  loading: boolean;
};

export const ResponseTimesLineChartView: FC<ResponseTimesLineChartViewProps> = ({ type, data, loading }) => {
  const { range, setRange, filteredData, datetimeData } = useChartRangeData({ data });

  const settings = useSelector((state: ReduxState) => state.core.chartSettings[type]);

  return (
    <BaseChartView
      title={MetricGroup.ResponseTimes}
      loading={loading}
      actions={[{ content: <ChartSettingsMenu type={type} /> }]}
    >
      <BaseLineChart
        xAxis={[{ data: datetimeData, scaleType: 'time', valueFormatter: timeValueFormatter }]}
        yAxis={mapChartYAxisData<ResponseTimes>({
          data: filteredData,
          settings,
          valueFormatter: msValueFormatter
        })}
      />
      <ChartTimeRangeSlider data={data} range={range} onRange={setRange} />
    </BaseChartView>
  );
};
