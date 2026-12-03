import { ThemeMode, ThemeSettings } from '@/entities/preferences/types/theme';
import { CoreTableSettings } from '@/entities/preferences/types/table-settings';
import { CoreChartSettings, CoreChartWidgetSettings } from '@/entities/preferences/types/chart-settings';
import { getDefaultCoreTableSettings } from '@/entities/preferences/lib/tables/utils';
import { getDefaultCoreChartSettings, getDefaultCoreChartWidgetSettings } from '@/entities/metric/lib/charts/utils';

export type CoreInitialState = {
  theme: ThemeSettings;
  tableSettings: CoreTableSettings;
  chartSettings: CoreChartSettings;
  chartWidgetSettings: CoreChartWidgetSettings;
};

export const INITIAL_CORE: CoreInitialState = {
  theme: { mode: ThemeMode.Light },
  tableSettings: getDefaultCoreTableSettings(),
  chartSettings: getDefaultCoreChartSettings(),
  chartWidgetSettings: getDefaultCoreChartWidgetSettings()
};
