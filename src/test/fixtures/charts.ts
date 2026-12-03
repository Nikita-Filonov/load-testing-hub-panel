import { ChartWidgetSettings, ChartWidgetType } from '@/entities/preferences/types/chart-settings';
import { setChartWidgetSettings } from '@/entities/preferences/model/slice';
import { createAppStore } from '@/app/store/store';

export const enableAllWidgetCharts = (store: ReturnType<typeof createAppStore>, type: ChartWidgetType) => {
  const settings = store.getState().core.chartWidgetSettings[type];
  store.dispatch(
    setChartWidgetSettings({
      type,
      settings: {
        charts: settings.charts.map((chart) => ({ ...chart, enabled: true }))
      } as ChartWidgetSettings<unknown>
    })
  );
};
