import { Percentiles } from '@/entities/metric/types/Percentiles';
import { BaseChartView } from '@/shared/ui/charts/BaseChartView';
import { dateTimeValueFormatter, mapChartYAxisData, msValueFormatter } from '@/entities/metric/lib/charts/Utils';
import { FC } from 'react';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/ChartSettingsMenu';
import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { BaseBarChart } from '@/shared/ui/charts/BaseBarChart';
import { Datetime } from '@/shared/types/Datetime';
import { ChartDatetimeRangeSlider } from '@/entities/metric/ui/sliders/charts/ChartDatetimeRangeSlider';
import { useChartRangeData } from '@/entities/metric/lib/charts/Hooks';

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
