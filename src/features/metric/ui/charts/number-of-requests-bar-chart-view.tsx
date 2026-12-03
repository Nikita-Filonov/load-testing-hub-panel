import { FC } from 'react';
import { NumberOfRequests } from '@/entities/metric/types/number-of-requests';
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

type NumberOfRequestsBarChartViewProps = {
  type: ChartType.MethodNumberOfRequestsBarChart | ChartType.DashboardNumberOfRequestsBarChart;
  data: (NumberOfRequests & Datetime)[];
  title: string;
  loading: boolean;
};

export const NumberOfRequestsBarChartView: FC<NumberOfRequestsBarChartViewProps> = (props) => {
  const { type, title, loading, data } = props;
  const { range, setRange, filteredData, datetimeData } = useChartRangeData({ data });

  const settings = useSelector((state: ReduxState) => state.core.chartSettings[type]);

  return (
    <BaseChartView title={title} loading={loading} actions={[{ content: <ChartSettingsMenu type={type} /> }]}>
      <BaseBarChart
        xAxis={[{ data: datetimeData, scaleType: 'band', valueFormatter: dateTimeValueFormatter }]}
        yAxis={mapChartYAxisData<NumberOfRequests>({ data: filteredData, settings })}
      />
      <ChartDatetimeRangeSlider data={data} range={range} onRange={setRange} />
    </BaseChartView>
  );
};
