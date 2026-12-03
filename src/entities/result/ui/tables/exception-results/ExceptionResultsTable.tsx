import { FC } from 'react';
import { BaseTable } from '@/shared/ui/tables/BaseTable';
import { ExceptionResultsTableHeader } from './ExceptionResultsTableHeader';
import { ExceptionResultsTableRow } from './ExceptionResultsTableRow';
import { ExceptionResult } from '@/entities/result/types/ExceptionResults';
import { useTableSorting } from '@/entities/preferences/lib/tables/Sorting';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { TableType } from '@/entities/preferences/types/TableSettings';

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
