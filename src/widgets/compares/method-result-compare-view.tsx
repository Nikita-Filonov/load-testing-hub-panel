import { FC } from 'react';
import { MethodResultCompare } from '@/entities/comparison/types/compares';
import { WidgetView } from '@/shared/ui/views/widget-view';
import { MethodResultCompareTable } from '@/entities/comparison/ui/tables/method-result-compare-table';
import { CompareLabel } from '@/entities/comparison/ui/labels/compare-label';
import { useDispatch, useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { CompareTableSettings, CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { setCompareWidgetSettings } from '@/entities/comparison/model/compare-settings/compare-settings-slice';
import { CompareViewSettingsMenu } from '@/features/comparison/ui/menus/compare-view-settings-menu';
import { SxProps, Theme } from '@mui/material';

type MethodResultCompareViewProps = {
  sx?: SxProps<Theme>;
  title: string;
  loading?: boolean;
  compare: MethodResultCompare;
  widgetType: CompareWidgetType;
};

export const MethodResultCompareView: FC<MethodResultCompareViewProps> = (props) => {
  const { sx, title, loading, compare, widgetType } = props;
  const dispatch = useDispatch();

  const settings = useSelector((state: ReduxState) => state.compareSettings.compareWidgetsSettings[widgetType]);

  const onSetTableSettings = (methodResultCompareTable: CompareTableSettings<MethodResultCompare>) => {
    dispatch(setCompareWidgetSettings({ type: widgetType, settings: { ...settings, methodResultCompareTable } }));
  };

  return (
    <WidgetView
      sx={sx}
      label={<CompareLabel compare={compare} />}
      title={title}
      loading={loading}
      actions={[
        {
          content: (
            <CompareViewSettingsMenu
              tableSettings={settings.methodResultCompareTable}
              setTableSettings={onSetTableSettings}
            />
          )
        }
      ]}
    >
      <MethodResultCompareTable compare={compare} settings={settings.methodResultCompareTable} />
    </WidgetView>
  );
};
