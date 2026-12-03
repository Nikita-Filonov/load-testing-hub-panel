import { BaseTableHeader, SortingTableHeaderProps } from '@/entities/preferences/ui/tables/base-table-header';
import { FC } from 'react';
import { HeaderSettings } from '@/entities/preferences/types/table-settings';

type MethodResultsPercentilesTableHeaderProps = {
  headers: HeaderSettings[];
} & SortingTableHeaderProps;

export const MethodResultsPercentilesTableHeader: FC<MethodResultsPercentilesTableHeaderProps> = (props) => {
  const { headers, orderBy, setOrderBy, orderDirection, setOrderDirection } = props;

  return (
    <BaseTableHeader
      cells={[{ value: undefined }, ...headers]}
      orderBy={orderBy}
      setOrderBy={setOrderBy}
      orderDirection={orderDirection}
      setOrderDirection={setOrderDirection}
    />
  );
};
