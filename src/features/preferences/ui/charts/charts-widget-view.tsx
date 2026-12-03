import { Fragment, ReactNode, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { EmptyView } from '@/shared/ui/views/empty-view';
import { ChartWidgetSettingsMenu } from '@/features/preferences/ui/menus/chart-widget-settings-menu';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import {
  ChartWidgetDisplaySettings,
  ChartWidgetSettings,
  ChartWidgetType
} from '@/entities/preferences/types/chart-settings';
import { WidgetView, WidgetViewProps } from '@/shared/ui/views/widget-view';
import { filterEnabledChartWidgetDisplaySettings } from '@/entities/metric/lib/charts/utils';

type Props<Keys> = {
  type: ChartWidgetType;
  title: string;
  renderChart: (chart: ChartWidgetDisplaySettings<Keys>) => ReactNode;
} & Pick<WidgetViewProps, 'allowClose' | 'defaultClose'>;

export const ChartsWidgetView = <Keys,>(props: Props<Keys>) => {
  const { type, title, renderChart, allowClose, defaultClose } = props;

  const settings = useSelector(
    (state: ReduxState) => state.core.chartWidgetSettings[type] as ChartWidgetSettings<Keys>
  );

  const charts = useMemo(() => settings.charts.filter(filterEnabledChartWidgetDisplaySettings), [settings.charts]);

  return (
    <WidgetView
      sx={{ mt: 3 }}
      title={title}
      actions={[{ content: <ChartWidgetSettingsMenu type={type} /> }]}
      allowClose={allowClose}
      defaultClose={defaultClose}
    >
      {charts.length === 0 && (
        <EmptyView
          title={'There is no charts to display'}
          description={'Click on the gear icon in the top-right corner to select comparison charts'}
          containerSx={{ mt: 5, mb: 5 }}
        />
      )}
      {charts.map((chart) => (
        <Fragment key={String(chart.key)}>{renderChart(chart)}</Fragment>
      ))}
    </WidgetView>
  );
};
