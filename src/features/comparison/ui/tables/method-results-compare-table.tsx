import { FC, Fragment, useMemo } from 'react';
import { BaseTable } from '@/shared/ui/tables/base-table';
import { MethodResultCompare } from '@/entities/comparison/types/compares';
import { CompareMetricTableRow } from '@/entities/comparison/ui/tables/compare-metric-table-row';
import { MethodResultsCompareTableRow } from './method-results-compare-table-row';
import { MethodResultsCompareTableHeader } from '@/entities/comparison/ui/tables/method-results-compare-table-header';
import { CompareTableSettings } from '@/entities/comparison/types/compare-table-settings';
import { filterEnabledCompareTableRowSettings, sortCompareTableRowSettings } from '@/entities/comparison/lib/utils';
import { useTableSorting } from '@/entities/preferences/lib/tables/sorting';

type MethodResultsCompareTableProps = {
  compares: MethodResultCompare[];
  settings: CompareTableSettings<MethodResultCompare>;
  onCompareMethodResultsHistory?: (compare: MethodResultCompare) => void;
};

export const MethodResultsCompareTable: FC<MethodResultsCompareTableProps> = (props) => {
  const { compares, settings, onCompareMethodResultsHistory } = props;
  const { sortedItems, orderBy, setOrderBy, orderDirection, setOrderDirection } = useTableSorting({ items: compares });

  const rows = useMemo(
    () => [...settings.rows].sort(sortCompareTableRowSettings).filter(filterEnabledCompareTableRowSettings),
    [settings.rows]
  );

  return (
    <BaseTable
      loading={false}
      header={
        <MethodResultsCompareTableHeader
          orderBy={orderBy}
          setOrderBy={setOrderBy}
          orderDirection={orderDirection}
          setOrderDirection={setOrderDirection}
          allowCompareMethodResultsHistory={Boolean(onCompareMethodResultsHistory)}
        />
      }
      containerSx={{ mt: 3 }}
    >
      {sortedItems.map((compare, index) => (
        <Fragment key={index}>
          <MethodResultsCompareTableRow
            compare={compare}
            numberOfRows={rows.length}
            onCompareMethodResultsHistory={onCompareMethodResultsHistory}
          />
          {rows.map((row) => (
            <CompareMetricTableRow key={row.index} metric={row.metricName} compare={compare[row.metricValue]} />
          ))}
        </Fragment>
      ))}
    </BaseTable>
  );
};
