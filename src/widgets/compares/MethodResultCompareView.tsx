import { FC } from 'react';
import { MethodResultCompare } from '@/entities/comparison/types/Compares';
import { WidgetView } from '@/shared/ui/views/WidgetView';
import { MethodResultCompareTable } from '@/entities/comparison/ui/tables/MethodResultCompareTable';
import { CompareLabel } from '@/entities/comparison/ui/labels/CompareLabel';
import { useDispatch, useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { CompareTableSettings, CompareWidgetType } from '@/entities/comparison/types/CompareTableSettings';
import { setCompareWidgetSettings } from '@/entities/comparison/model/CompareSettings/CompareSettingsSlice';
import { CompareViewSettingsMenu } from '@/features/comparison/ui/menus/CompareViewSettingsMenu';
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
