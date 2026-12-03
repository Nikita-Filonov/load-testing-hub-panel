import { ResponseTimes } from '@/entities/metric/types/response-times';
import { BaseChartView } from '@/shared/ui/charts/base-chart-view';
import { BaseBarChart } from '@/shared/ui/charts/base-bar-chart';
import { dateTimeValueFormatter, mapChartYAxisData, msValueFormatter } from '@/entities/metric/lib/charts/utils';
import { FC } from 'react';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/chart-settings-menu';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { ChartType } from '@/entities/preferences/types/chart-settings';
import { Datetime } from '@/shared/types/datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/hooks';
import { ChartDatetimeRangeSlider } from '@/entities/metric/ui/sliders/charts/chart-datetime-range-slider';

type ResponseTimesBarChartViewProps = {
  type: ChartType.MethodResponseTimesBarChart | ChartType.DashboardResponseTimesBarChart;
  data: (ResponseTimes & Datetime)[];
  title: string;
  loading: boolean;
};

export const ResponseTimesBarChartView: FC<ResponseTimesBarChartViewProps> = ({ type, data, title, loading }) => {
  const { range, setRange, filteredData, datetimeData } = useChartRangeData({ data });

  const settings = useSelector((state: ReduxState) => state.core.chartSettings[type]);

  return (
    <BaseChartView title={title} loading={loading} actions={[{ content: <ChartSettingsMenu type={type} /> }]}>
      <BaseBarChart
        xAxis={[{ data: datetimeData, scaleType: 'band', valueFormatter: dateTimeValueFormatter }]}
        yAxis={mapChartYAxisData<ResponseTimes>({
          data: filteredData,
          settings,
          valueFormatter: msValueFormatter
        })}
      />
      <ChartDatetimeRangeSlider data={data} range={range} onRange={setRange} />
    </BaseChartView>
  );
};
