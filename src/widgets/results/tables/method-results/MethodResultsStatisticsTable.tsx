import { FC } from 'react';
import { BaseTable } from '@/shared/ui/tables/BaseTable';
import { MethodResultsStatisticsTableHeader } from './MethodResultsStatisticsTableHeader';
import { MethodResultsStatisticsTableRow } from './MethodResultsStatisticsTableRow';
import { MethodResult } from '@/entities/result/types/MethodResults';
import { useTableSorting } from '@/entities/preferences/lib/tables/Sorting';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { TableType } from '@/entities/preferences/types/TableSettings';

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
