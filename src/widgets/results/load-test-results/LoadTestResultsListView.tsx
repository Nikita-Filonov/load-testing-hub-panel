import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useQuery } from '@tanstack/react-query';
import { loadTestResultsApi } from '@/entities/result/api/load-test-results-api';
import { useState } from 'react';
import { Box } from '@mui/material';
import { BasePagination } from '@/shared/ui/pagination/BasePagination';
import { LoadTestResultView } from './LoadTestResultView';
import { LoadTestResult } from '@/entities/result/types/LoadTestResults';
import { EmptyView } from '@/shared/ui/views/EmptyView';
import { ListView } from '@/shared/ui/views/ListView';
import { LoadTestResultsToolbarView } from './LoadTestResultsToolbarView';
import type { LoadTestResultsFilters } from '@/entities/result/types/LoadTestResults';
import { getDefaultLoadTestResultsFilters } from '@/entities/result/lib/Utils';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/LoadTestResults/InitialState';
import { ScenarioDetailsModal } from '@/widgets/scenarios/ui/modals/ScenarioDetailsModal';
import SetLoadTestResultCommentModal from '@/features/result/ui/modals/LoadTestsResults/SetLoadTestResultCommentModal';

const limit = 20;

const LoadTestResultsListView = () => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const [page, setPage] = useState(1);
  const [offset, setOffset] = useState(0);
  const [result, setResult] = useState<LoadTestResult>(INITIAL_LOAD_TEST_RESULTS.loadTestResultDetails);
  const [filters, setFilters] = useState<LoadTestResultsFilters>(getDefaultLoadTestResultsFilters());
  const [scenarioDetailsModal, setScenarioDetailsModal] = useState(false);
  const [loadTestResultCommentModal, setLoadTestResultCommentModal] = useState(false);

  const loadTestResultsQuery = useQuery({
    ...loadTestResultsApi.getLoadTestResults({
      serviceId: service.id,
      scenarioId: scenario.id,
      limit,
      offset,
      ...filters
    }),
    enabled: Boolean(service.id)
  });
  const loadTestResults = loadTestResultsQuery.data?.items ?? INITIAL_LOAD_TEST_RESULTS.loadTestResults;
  const loadTestResultsTotal = loadTestResultsQuery.data?.total ?? INITIAL_LOAD_TEST_RESULTS.loadTestResultsTotal;

  const onSetComment = (result: LoadTestResult) => {
    setResult(result);
    setLoadTestResultCommentModal(true);
  };

  const onScenarioDetails = (result: LoadTestResult) => {
    setResult(result);
    setScenarioDetailsModal(true);
  };

  return (
    <Box>
      <LoadTestResultsToolbarView filters={filters} setFilters={setFilters} />
      {loadTestResults.length === 0 && !loadTestResultsQuery.isFetching && (
        <EmptyView
          containerSx={{ mt: 6 }}
          title={'There is no results'}
          description={'Results from the load test pipeline will be displayed here'}
        />
      )}
      <ListView loading={loadTestResultsQuery.isFetching}>
        {loadTestResults.map((result) => (
          <LoadTestResultView
            key={result.id}
            result={result}
            onSetComment={onSetComment}
            onScenarioDetails={onScenarioDetails}
          />
        ))}
        {loadTestResults.length > 0 && (
          <BasePagination
            page={page}
            total={loadTestResultsTotal}
            limit={limit}
            setPage={setPage}
            setOffset={setOffset}
          />
        )}
      </ListView>

      <ScenarioDetailsModal
        modal={scenarioDetailsModal}
        setModal={setScenarioDetailsModal}
        scenarioId={result.scenario.id}
      />

      <SetLoadTestResultCommentModal
        modal={loadTestResultCommentModal}
        setModal={setLoadTestResultCommentModal}
        loadTestResultId={result.id}
      />
    </Box>
  );
};

export default LoadTestResultsListView;
