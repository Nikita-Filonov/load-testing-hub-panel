import { MethodResultsStatisticsTable } from '@/widgets/results/tables/method-results/method-results-statistics-table';
import { FC, useMemo, useState } from 'react';
import { MethodResult } from '@/entities/result/types/method-results';
import { WidgetView } from '@/shared/ui/views/widget-view';
import { SearchView } from '@/shared/ui/views/search-view';
import { TableSettingsMenu } from '@/features/preferences/ui/menus/table-settings-menu';
import { TableType } from '@/entities/preferences/types/table-settings';
import { INITIAL_METHOD_RESULTS } from '@/entities/result/model/method-results/initial-state';
import { MethodResultDetailsModal } from '@/widgets/results/ui/modals/method-results/method-result-details-modal';

type MethodResultsStatisticsViewProps = {
  results: MethodResult[];
  loading: boolean;
};

const MethodResultsStatisticsView: FC<MethodResultsStatisticsViewProps> = ({ results, loading }) => {
  const [result, setResult] = useState<MethodResult>(INITIAL_METHOD_RESULTS.methodResultDetails);
  const [search, setSearch] = useState('');
  const [methodResultDetailsModal, setMethodResultDetailsModal] = useState(false);

  const filteredResults = useMemo(
    () => results.filter((result) => result.method.toLowerCase().includes(search.toLowerCase())),
    [search, results]
  );

  const onMethodResultDetails = (result: MethodResult) => {
    setResult(result);
    setMethodResultDetailsModal(true);
  };

  return (
    <WidgetView
      sx={{ mt: 3 }}
      title={'Statistics of methods'}
      loading={loading}
      actions={[{ content: <TableSettingsMenu type={TableType.MethodResultsStatisticsTable} /> }]}
    >
      <SearchView
        value={search}
        onChange={setSearch}
        placeholder={'Search by method name'}
        totalResults={filteredResults.length}
      />
      <MethodResultsStatisticsTable results={filteredResults} onMethodResultDetails={onMethodResultDetails} />
      <MethodResultDetailsModal
        modal={methodResultDetailsModal}
        setModal={setMethodResultDetailsModal}
        methodResultId={result.id}
      />
    </WidgetView>
  );
};

export default MethodResultsStatisticsView;
