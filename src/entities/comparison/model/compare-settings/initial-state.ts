import { CompareWidgetSettings, CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { getDefaultCompareWidgetSettings } from '@/entities/comparison/lib/compare/utils';

export type CompareSettingsInitialState = {
  compareWidgetsSettings: { [x in CompareWidgetType]: CompareWidgetSettings };
};

export const INITIAL_COMPARE_SETTINGS: CompareSettingsInitialState = {
  compareWidgetsSettings: {
    [CompareWidgetType.CompareResultWithResults]: getDefaultCompareWidgetSettings(),
    [CompareWidgetType.CompareResultWithAverages]: getDefaultCompareWidgetSettings(),
    [CompareWidgetType.CompareResultWithScenario]: getDefaultCompareWidgetSettings(),
    [CompareWidgetType.CompareMethodWithScenario]: getDefaultCompareWidgetSettings(),
    [CompareWidgetType.CompareAveragesWithScenario]: getDefaultCompareWidgetSettings(),
    [CompareWidgetType.CompareResultWithResultsAverageSummary]: getDefaultCompareWidgetSettings()
  }
};
