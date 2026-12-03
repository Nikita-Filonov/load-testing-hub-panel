import { FC, useMemo } from 'react';
import { BaseTable } from '@/shared/ui/tables/BaseTable';
import { MethodResultCompare } from '@/entities/comparison/types/Compares';
import { CompareMetricTableRow } from './CompareMetricTableRow';
import { CompareMetricTableHeader } from './CompareMetricTableHeader';
import { CompareTableSettings } from '@/entities/comparison/types/CompareTableSettings';
import { filterEnabledCompareTableRowSettings, sortCompareTableRowSettings } from '@/entities/comparison/lib/Utils';

type MethodResultCompareTableProps = {
  compare: MethodResultCompare;
  settings: CompareTableSettings<MethodResultCompare>;
};

export const MethodResultCompareTable: FC<MethodResultCompareTableProps> = (props) => {
  const { compare, settings } = props;

  const rows = useMemo(
    () => [...settings.rows].sort(sortCompareTableRowSettings).filter(filterEnabledCompareTableRowSettings),
    [settings.rows]
  );

  return (
    <BaseTable loading={false} header={<CompareMetricTableHeader />} containerSx={{ mt: 3 }}>
      {rows.map((row) => (
        <CompareMetricTableRow key={row.index} metric={row.metricName} compare={compare[row.metricValue]} />
      ))}
    </BaseTable>
  );
};
