import { FC } from 'react';
import { BaseTable } from '@/shared/ui/tables/base-table';
import { MethodResult } from '@/entities/result/types/method-results';
import { MethodResultsPercentilesTableHeader } from './method-results-percentiles-table-header';
import { MethodResultsPercentilesTableRow } from './method-results-percentiles-table-row';
import { useTableSorting } from '@/entities/preferences/lib/tables/sorting';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/redux-state';
import { TableType } from '@/entities/preferences/types/table-settings';

type MethodResultsPercentilesTableProps = {
  results: MethodResult[];
  onMethodResultDetails: (result: MethodResult) => void;
};

export const MethodResultsPercentilesTable: FC<MethodResultsPercentilesTableProps> = (props) => {
  const { results, onMethodResultDetails } = props;
  const { sortedItems, orderBy, setOrderBy, orderDirection, setOrderDirection } = useTableSorting({ items: results });

  const settings = useSelector(
    (state: ReduxState) => state.core.tableSettings[TableType.MethodResultsPercentilesTable]
  );

  return (
    <BaseTable
      loading={false}
      containerSx={{ mt: 3 }}
      header={
        <MethodResultsPercentilesTableHeader
          headers={settings.headers}
          orderBy={orderBy}
          setOrderBy={setOrderBy}
          orderDirection={orderDirection}
          setOrderDirection={setOrderDirection}
        />
      }
    >
      {sortedItems.map((result, index) => (
        <MethodResultsPercentilesTableRow
          key={index}
          rows={settings.rows}
          result={result}
          onMethodResultDetails={onMethodResultDetails}
        />
      ))}
    </BaseTable>
  );
};
