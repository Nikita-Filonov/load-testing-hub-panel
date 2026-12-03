import { useQuery } from '@tanstack/react-query';
import { exceptionResultsApi } from '@/entities/result/api/exception-results-api';
import { INITIAL_EXCEPTION_RESULTS } from '@/entities/result/model/ExceptionResults/InitialState';
import { FC, useMemo, useState } from 'react';
import { ExceptionResultsTable } from '@/entities/result/ui/tables/exception-results/ExceptionResultsTable';
import { ExceptionResult } from '@/entities/result/types/ExceptionResults';
import { ExceptionResultDetailsModal } from '@/widgets/results/ui/modals/ExceptionResults/ExceptionResultDetailsModal';
import { WidgetView } from '@/shared/ui/views/WidgetView';
import { TableSettingsMenu } from '@/features/preferences/ui/menus/TableSettingsMenu';
import { TableType } from '@/entities/preferences/types/TableSettings';
import { SearchView } from '@/shared/ui/views/SearchView';

type ExceptionResultsViewProps = {
  loadTestResultId: number;
};

const ExceptionResultsView: FC<ExceptionResultsViewProps> = ({ loadTestResultId }) => {
  const [search, setSearch] = useState('');
  const [result, setResult] = useState<null | ExceptionResult>(null);
  const [exceptionResultDetailsModal, setExceptionResultDetailsModal] = useState(false);

  const exceptionResultsQuery = useQuery({
    ...exceptionResultsApi.getExceptionResults({ loadTestResultId }),
    enabled: Boolean(loadTestResultId)
  });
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
