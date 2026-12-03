import { FC } from 'react';
import { RequestsPerSecond } from '@/entities/metric/types/requests-per-second';
import { BaseChartView } from '@/shared/ui/charts/base-chart-view';
import { BaseBarChart } from '@/shared/ui/charts/base-bar-chart';
import { dateTimeValueFormatter, mapChartYAxisData } from '@/entities/metric/lib/charts/utils';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { ChartType } from '@/entities/preferences/types/chart-settings';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/chart-settings-menu';
import { Datetime } from '@/shared/types/datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/hooks';
import { ChartDatetimeRangeSlider } from '@/entities/metric/ui/sliders/charts/chart-datetime-range-slider';

type RequestsPerSecondBarChartViewProps = {
  type: ChartType.MethodRequestsPerSecondBarChart | ChartType.DashboardRequestsPerSecondBarChart;
  data: (RequestsPerSecond & Datetime)[];
  title: string;
  loading: boolean;
};

export const RequestsPerSecondBarChartView: FC<RequestsPerSecondBarChartViewProps> = (props) => {
  const { type, data, title, loading } = props;
  const { range, setRange, filteredData, datetimeData } = useChartRangeData({ data });

  const settings = useSelector((state: ReduxState) => state.core.chartSettings[type]);

  return (
    <BaseChartView title={title} loading={loading} actions={[{ content: <ChartSettingsMenu type={type} /> }]}>
      <BaseBarChart
        xAxis={[{ data: datetimeData, scaleType: 'band', valueFormatter: dateTimeValueFormatter }]}
        yAxis={mapChartYAxisData<RequestsPerSecond>({ data: filteredData, settings })}
      />
      <ChartDatetimeRangeSlider data={data} range={range} onRange={setRange} />
    </BaseChartView>
  );
};
