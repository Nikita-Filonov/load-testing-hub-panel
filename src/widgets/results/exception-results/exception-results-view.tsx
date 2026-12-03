import { FC, useMemo, useState } from 'react';

import { TableType } from '@/entities/preferences/types/table-settings';
import { useExceptionResultsQuery } from '@/entities/result';
import { INITIAL_EXCEPTION_RESULTS } from '@/entities/result/model/exception-results/initial-state';
import { ExceptionResult } from '@/entities/result/types/exception-results';
import { ExceptionResultsTable } from '@/entities/result/ui/tables/exception-results/exception-results-table';
import { TableSettingsMenu } from '@/features/preferences/ui/menus/table-settings-menu';
import { SearchView } from '@/shared/ui/views/search-view';
import { WidgetView } from '@/shared/ui/views/widget-view';
import { ExceptionResultDetailsModal } from '@/widgets/results/ui/modals/exception-results/exception-result-details-modal';

type ExceptionResultsViewProps = {
  loadTestResultId: number;
};

const ExceptionResultsView: FC<ExceptionResultsViewProps> = ({ loadTestResultId }) => {
  const [search, setSearch] = useState('');
  const [result, setResult] = useState<null | ExceptionResult>(null);
  const [exceptionResultDetailsModal, setExceptionResultDetailsModal] = useState(false);

  const exceptionResultsQuery = useExceptionResultsQuery({ loadTestResultId }, { enabled: Boolean(loadTestResultId) });
  const results = exceptionResultsQuery.data?.results ?? INITIAL_EXCEPTION_RESULTS.exceptionResults;

  const filteredResults = useMemo(
    () => results.filter((result) => result.message.toLowerCase().includes(search.toLowerCase())),
    [search, results]
  );

  const onViewDetails = (result: ExceptionResult) => {
    setResult(result);
    setExceptionResultDetailsModal(true);
  };

  return (
    <WidgetView
      sx={{ mt: 3 }}
      title={'Exceptions'}
      actions={[{ content: <TableSettingsMenu type={TableType.ExceptionResultsTable} /> }]}
    >
      <SearchView
        value={search}
        onChange={setSearch}
        placeholder={'Search by message'}
        totalResults={filteredResults.length}
      />
      <ExceptionResultsTable
        results={filteredResults}
        loading={exceptionResultsQuery.isFetching}
        onViewDetails={onViewDetails}
      />
      {result && (
        <ExceptionResultDetailsModal
          modal={exceptionResultDetailsModal}
          setModal={setExceptionResultDetailsModal}
          exceptionResultId={result.id}
        />
      )}
    </WidgetView>
  );
};

export default ExceptionResultsView;
