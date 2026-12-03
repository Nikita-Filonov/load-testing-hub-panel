import { FC } from 'react';
import { BaseTable } from '@/shared/ui/tables/base-table';
import { MethodResultsStatisticsTableHeader } from './method-results-statistics-table-header';
import { MethodResultsStatisticsTableRow } from './method-results-statistics-table-row';
import { MethodResult } from '@/entities/result/types/method-results';
import { useTableSorting } from '@/entities/preferences/lib/tables/sorting';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { TableType } from '@/entities/preferences/types/table-settings';

type MethodResultsStatisticsTableProps = {
  results: MethodResult[];
  onMethodResultDetails: (result: MethodResult) => void;
};

export const MethodResultsStatisticsTable: FC<MethodResultsStatisticsTableProps> = (props) => {
  const { results, onMethodResultDetails } = props;
  const { sortedItems, orderBy, setOrderBy, orderDirection, setOrderDirection } = useTableSorting({ items: results });

  const settings = useSelector((state: ReduxState) => state.core.tableSettings[TableType.MethodResultsStatisticsTable]);

  return (
    <BaseTable
      loading={false}
      containerSx={{ mt: 3 }}
      header={
        <MethodResultsStatisticsTableHeader
          headers={settings.headers}
          orderBy={orderBy}
          setOrderBy={setOrderBy}
          orderDirection={orderDirection}
          setOrderDirection={setOrderDirection}
        />
      }
    >
      {sortedItems.map((result, index) => (
        <MethodResultsStatisticsTableRow
          key={index}
          rows={settings.rows}
          result={result}
          onMethodResultDetails={onMethodResultDetails}
        />
      ))}
    </BaseTable>
  );
};
