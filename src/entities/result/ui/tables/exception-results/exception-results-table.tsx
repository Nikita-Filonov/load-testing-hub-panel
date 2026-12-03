import { FC } from 'react';
import { BaseTable } from '@/shared/ui/tables/base-table';
import { ExceptionResultsTableHeader } from './exception-results-table-header';
import { ExceptionResultsTableRow } from './exception-results-table-row';
import { ExceptionResult } from '@/entities/result/types/exception-results';
import { useTableSorting } from '@/entities/preferences/lib/tables/sorting';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { TableType } from '@/entities/preferences/types/table-settings';

type ExceptionResultsTableProps = {
  loading: boolean;
  results: ExceptionResult[];
  onViewDetails: (result: ExceptionResult) => void;
};

export const ExceptionResultsTable: FC<ExceptionResultsTableProps> = (props) => {
  const { results, loading, onViewDetails } = props;
  const { sortedItems, orderBy, setOrderBy, orderDirection, setOrderDirection } = useTableSorting({ items: results });

  const settings = useSelector((state: ReduxState) => state.core.tableSettings[TableType.ExceptionResultsTable]);

  return (
    <BaseTable
      loading={loading}
      containerSx={{ mt: 3 }}
      header={
        <ExceptionResultsTableHeader
          headers={settings.headers}
          orderBy={orderBy}
          setOrderBy={setOrderBy}
          orderDirection={orderDirection}
          setOrderDirection={setOrderDirection}
        />
      }
    >
      {sortedItems.map((result, index) => (
        <ExceptionResultsTableRow key={index} rows={settings.rows} result={result} onViewDetails={onViewDetails} />
      ))}
    </BaseTable>
  );
};
