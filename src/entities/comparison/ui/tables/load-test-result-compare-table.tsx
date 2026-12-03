import { FC, useMemo } from 'react';
import { BaseTable } from '@/shared/ui/tables/base-table';
import { LoadTestResultCompare } from '@/entities/comparison/types/compares';
import { CompareMetricTableHeader } from './compare-metric-table-header';
import { CompareMetricTableRow } from './compare-metric-table-row';
import { CompareTableSettings } from '@/entities/comparison/types/compare-table-settings';
import { filterEnabledCompareTableRowSettings, sortCompareTableRowSettings } from '@/entities/comparison/lib/utils';

type LoadTestResultCompareTableProps = {
  compare: LoadTestResultCompare;
  settings: CompareTableSettings<LoadTestResultCompare>;
};

export const LoadTestResultCompareTable: FC<LoadTestResultCompareTableProps> = (props) => {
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
