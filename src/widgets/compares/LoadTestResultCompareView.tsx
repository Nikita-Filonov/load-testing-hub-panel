import { LoadTestResultCompare } from '@/entities/comparison/types/Compares';
import { FC } from 'react';
import { WidgetView } from '@/shared/ui/views/WidgetView';
import { CompareLabel } from '@/entities/comparison/ui/labels/CompareLabel';
import { LoadTestResultCompareTable } from '@/entities/comparison/ui/tables/LoadTestResultCompareTable';
import { CompareViewSettingsMenu } from '@/features/comparison/ui/menus/CompareViewSettingsMenu';
import { CompareTableSettings, CompareWidgetType } from '@/entities/comparison/types/CompareTableSettings';
import { useDispatch, useSelector } from 'react-redux';
import { setCompareWidgetSettings } from '@/entities/comparison/model/CompareSettings/CompareSettingsSlice';
import { ReduxState } from '@/entities/preferences/model/ReduxState';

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
