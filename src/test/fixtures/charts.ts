import { ChartWidgetSettings, ChartWidgetType } from '@/entities/preferences/types/ChartSettings';
import { setChartWidgetSettings } from '@/entities/preferences/model/Slice';
import { createAppStore } from '@/app/store/Store';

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
