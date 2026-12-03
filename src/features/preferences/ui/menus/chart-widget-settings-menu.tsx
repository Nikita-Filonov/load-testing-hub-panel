import { FC, useMemo } from 'react';
import { SwitchMenuItem } from '@/shared/ui/menu-items/switch-menu-item';
import { useDispatch, useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { setChartWidgetSettings } from '@/entities/preferences/model/slice';
import {
  filterEnabledChartWidgetDisplaySettings,
  sortChartWidgetDisplaySettings
} from '@/entities/metric/lib/charts/utils';
import { ChartWidgetSettings, ChartWidgetType } from '@/entities/preferences/types/chart-settings';
import { SettingsMenu } from '@/shared/ui/menus/settings-menu';

type ChartWidgetSettingsMenuProps = {
  type: ChartWidgetType;
};

export const ChartWidgetSettingsMenu: FC<ChartWidgetSettingsMenuProps> = (props) => {
  const { type } = props;
  const dispatch = useDispatch();

  const settings = useSelector(
    (state: ReduxState) => state.core.chartWidgetSettings[type] as ChartWidgetSettings<unknown>
  );

  const charts = useMemo(() => [...settings.charts].sort(sortChartWidgetDisplaySettings), [settings.charts]);

  const enabledCharts = useMemo(() => charts.filter(filterEnabledChartWidgetDisplaySettings), [charts]);

  const setChartEnabled = (index: number) => (enabled: boolean) => {
    const charts = settings.charts.map((chart) => (chart.index === index ? { ...chart, enabled } : chart));

    dispatch(setChartWidgetSettings({ type, settings: { ...settings, charts } }));
  };

  return (
    <SettingsMenu badgeContent={enabledCharts.length}>
      {charts.map((chart, index) => (
        <SwitchMenuItem
          key={index}
          label={chart.title}
          checked={chart.enabled}
          onChange={setChartEnabled(chart.index)}
        />
      ))}
    </SettingsMenu>
  );
};
