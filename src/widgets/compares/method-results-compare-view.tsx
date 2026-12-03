import { FC } from 'react';
import { MethodResultCompare } from '@/entities/comparison/types/compares';
import { WidgetView } from '@/shared/ui/views/widget-view';
import { MethodResultsCompareTable } from '@/features/comparison/ui/tables/method-results-compare-table';
import { CompareViewSettingsMenu } from '@/features/comparison/ui/menus/compare-view-settings-menu';
import { CompareTableSettings, CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { useDispatch, useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { setCompareWidgetSettings } from '@/entities/comparison/model/compare-settings/compare-settings-slice';

type MethodResultCompareViewProps = {
  compares: MethodResultCompare[];
  widgetType: CompareWidgetType;
  onCompareMethodResultsHistory?: (compare: MethodResultCompare) => void;
};

export const MethodResultsCompareView: FC<MethodResultCompareViewProps> = (props) => {
  const { compares, widgetType, onCompareMethodResultsHistory } = props;
  const dispatch = useDispatch();

  const settings = useSelector((state: ReduxState) => state.compareSettings.compareWidgetsSettings[widgetType]);

  const onSetTableSettings = (methodResultsCompareTable: CompareTableSettings<MethodResultCompare>) => {
    dispatch(setCompareWidgetSettings({ type: widgetType, settings: { ...settings, methodResultsCompareTable } }));
  };

  return (
    <WidgetView
      sx={{ mt: 3 }}
      title={'Comparison of method values'}
      actions={[
        {
          content: (
            <CompareViewSettingsMenu
              tableSettings={settings.methodResultsCompareTable}
              setTableSettings={onSetTableSettings}
            />
          )
        }
      ]}
      allowClose
    >
      <MethodResultsCompareTable
        compares={compares}
        settings={settings.methodResultsCompareTable}
        onCompareMethodResultsHistory={onCompareMethodResultsHistory}
      />
    </WidgetView>
  );
};
