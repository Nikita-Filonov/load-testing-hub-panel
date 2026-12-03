import { ResponseTimes } from '@/entities/metric/types/ResponseTimes';
import { BaseChartView } from '@/shared/ui/charts/BaseChartView';
import { BaseBarChart } from '@/shared/ui/charts/BaseBarChart';
import { dateTimeValueFormatter, mapChartYAxisData, msValueFormatter } from '@/entities/metric/lib/charts/Utils';
import { FC } from 'react';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/ChartSettingsMenu';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { Datetime } from '@/shared/types/Datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/Hooks';
import { ChartDatetimeRangeSlider } from '@/entities/metric/ui/sliders/charts/ChartDatetimeRangeSlider';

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
