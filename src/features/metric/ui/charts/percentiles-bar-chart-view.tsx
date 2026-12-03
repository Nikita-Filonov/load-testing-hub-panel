import { Percentiles } from '@/entities/metric/types/percentiles';
import { BaseChartView } from '@/shared/ui/charts/base-chart-view';
import { dateTimeValueFormatter, mapChartYAxisData, msValueFormatter } from '@/entities/metric/lib/charts/utils';
import { FC } from 'react';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/chart-settings-menu';
import { ChartType } from '@/entities/preferences/types/chart-settings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { BaseBarChart } from '@/shared/ui/charts/base-bar-chart';
import { Datetime } from '@/shared/types/datetime';
import { ChartDatetimeRangeSlider } from '@/entities/metric/ui/sliders/charts/chart-datetime-range-slider';
import { useChartRangeData } from '@/entities/metric/lib/charts/hooks';

type PercentilesBarChartViewProps = {
  type: ChartType.MethodPercentilesBarChart | ChartType.DashboardPercentilesBarChart;
  data: (Percentiles & Datetime)[];
  title: string;
  loading: boolean;
};

export const PercentilesBarChartView: FC<PercentilesBarChartViewProps> = ({ type, data, title, loading }) => {
  const { range, setRange, filteredData, datetimeData } = useChartRangeData({ data });

  const settings = useSelector((state: ReduxState) => state.core.chartSettings[type]);

  return (
    <BaseChartView title={title} loading={loading} actions={[{ content: <ChartSettingsMenu type={type} /> }]}>
      <BaseBarChart
        xAxis={[{ data: datetimeData, scaleType: 'band', valueFormatter: dateTimeValueFormatter }]}
        yAxis={mapChartYAxisData<Percentiles>({ data: filteredData, settings, valueFormatter: msValueFormatter })}
      />
      <ChartDatetimeRangeSlider data={data} range={range} onRange={setRange} />
    </BaseChartView>
  );
};
