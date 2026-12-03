import { LoadTestResultCompare } from '@/entities/comparison/types/compares';
import { FC } from 'react';
import { WidgetView } from '@/shared/ui/views/widget-view';
import { CompareLabel } from '@/entities/comparison/ui/labels/compare-label';
import { LoadTestResultCompareTable } from '@/entities/comparison/ui/tables/load-test-result-compare-table';
import { CompareViewSettingsMenu } from '@/features/comparison/ui/menus/compare-view-settings-menu';
import { CompareTableSettings, CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { useDispatch, useSelector } from 'react-redux';
import { setCompareWidgetSettings } from '@/entities/comparison/model/compare-settings/compare-settings-slice';
import { ReduxState } from '@/entities/preferences/model/redux-state';

type BaseCompareViewProps = {
  title?: string;
  compare: LoadTestResultCompare;
  loading?: boolean;
  widgetType: CompareWidgetType;
};

export const LoadTestResultCompareView: FC<BaseCompareViewProps> = (props) => {
  const { title, compare, loading, widgetType } = props;
  const dispatch = useDispatch();

  const settings = useSelector((state: ReduxState) => state.compareSettings.compareWidgetsSettings[widgetType]);

  const onSetTableSettings = (loadTestResultCompareTable: CompareTableSettings<LoadTestResultCompare>) => {
    dispatch(setCompareWidgetSettings({ type: widgetType, settings: { ...settings, loadTestResultCompareTable } }));
  };

  return (
    <WidgetView
      sx={{ mt: 3 }}
      title={title || 'Comparison of average values'}
      label={<CompareLabel compare={compare} />}
      loading={loading}
      actions={[
        {
          content: (
            <CompareViewSettingsMenu
              tableSettings={settings.loadTestResultCompareTable}
              setTableSettings={onSetTableSettings}
            />
          )
        }
      ]}
      allowClose
    >
      <LoadTestResultCompareTable compare={compare} settings={settings.loadTestResultCompareTable} />
    </WidgetView>
  );
};
