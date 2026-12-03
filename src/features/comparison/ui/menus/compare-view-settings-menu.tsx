import { useMemo } from 'react';
import { CompareTableSettings } from '@/entities/comparison/types/compare-table-settings';
import { filterEnabledCompareTableRowSettings, sortCompareTableRowSettings } from '@/entities/comparison/lib/utils';
import { BaseCompare } from '@/entities/comparison/types/compares';
import { SwitchMenuItem } from '@/shared/ui/menu-items/switch-menu-item';
import { SettingsMenu } from '@/shared/ui/menus/settings-menu';

type CompareViewSettingsMenuProps<T extends BaseCompare> = {
  tableSettings: CompareTableSettings<T>;
  setTableSettings: (settings: CompareTableSettings<T>) => void;
};

export const CompareViewSettingsMenu = <T extends BaseCompare>(props: CompareViewSettingsMenuProps<T>) => {
  const { tableSettings, setTableSettings } = props;

  const rows = useMemo(() => [...tableSettings.rows].sort(sortCompareTableRowSettings), [tableSettings.rows]);

  const enabledRows = useMemo(() => rows.filter(filterEnabledCompareTableRowSettings), [rows]);

  const setRowEnabled = (rowIndex: number) => (enabled: boolean) => {
    const rows = tableSettings.rows.map((row) => (row.index === rowIndex ? { ...row, enabled } : row));

    setTableSettings({ ...tableSettings, rows });
  };

  return (
    <SettingsMenu badgeContent={enabledRows.length}>
      {rows.map((row) => (
        <SwitchMenuItem
          key={row.index}
          label={row.metricName}
          checked={row.enabled}
          onChange={setRowEnabled(row.index)}
        />
      ))}
    </SettingsMenu>
  );
};
