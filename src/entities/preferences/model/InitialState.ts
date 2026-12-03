import { ThemeMode, ThemeSettings } from '@/entities/preferences/types/Theme';
import { CoreTableSettings } from '@/entities/preferences/types/TableSettings';
import { CoreChartSettings, CoreChartWidgetSettings } from '@/entities/preferences/types/ChartSettings';
import { getDefaultCoreTableSettings } from '@/entities/preferences/lib/tables/Utils';
import { getDefaultCoreChartSettings, getDefaultCoreChartWidgetSettings } from '@/entities/metric/lib/charts/Utils';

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
