import { FC } from 'react';
import { BaseTable } from '@/shared/ui/tables/BaseTable';
import { MethodResult } from '@/entities/result/types/MethodResults';
import { MethodResultsPercentilesTableHeader } from './MethodResultsPercentilesTableHeader';
import { MethodResultsPercentilesTableRow } from './MethodResultsPercentilesTableRow';
import { useTableSorting } from '@/entities/preferences/lib/tables/Sorting';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { TableType } from '@/entities/preferences/types/TableSettings';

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
