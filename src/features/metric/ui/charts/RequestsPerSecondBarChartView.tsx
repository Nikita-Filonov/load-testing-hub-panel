import { FC } from 'react';
import { RequestsPerSecond } from '@/entities/metric/types/RequestsPerSecond';
import { BaseChartView } from '@/shared/ui/charts/BaseChartView';
import { BaseBarChart } from '@/shared/ui/charts/BaseBarChart';
import { dateTimeValueFormatter, mapChartYAxisData } from '@/entities/metric/lib/charts/Utils';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/ChartSettingsMenu';
import { Datetime } from '@/shared/types/Datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/Hooks';
import { ChartDatetimeRangeSlider } from '@/entities/metric/ui/sliders/charts/ChartDatetimeRangeSlider';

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
