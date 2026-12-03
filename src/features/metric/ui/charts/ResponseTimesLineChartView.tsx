import { BaseLineChart } from '@/shared/ui/charts/BaseLineChart';
import { BaseChartView } from '@/shared/ui/charts/BaseChartView';
import { FC } from 'react';
import { mapChartYAxisData, msValueFormatter, timeValueFormatter } from '@/entities/metric/lib/charts/Utils';
import { ResponseTimes } from '@/entities/metric/types/ResponseTimes';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/ChartSettingsMenu';
import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { Datetime } from '@/shared/types/Datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/Hooks';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/ChartTimeRangeSlider';
import { MetricGroup } from '@/entities/metric/types/Base';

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
