import { Box, List } from '@mui/material';
import { useState } from 'react';

import { useLoadTestResultsQuery } from '@/entities/result';
import { getDefaultLoadTestResultsFilters } from '@/entities/result/lib/utils';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/load-test-results/initial-state';
import type { LoadTestResult, LoadTestResultsFilters } from '@/entities/result/types/load-test-results';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import SetLoadTestResultCommentModal from '@/features/result/ui/modals/load-tests-results/set-load-test-result-comment-modal';
import { BasePagination } from '@/shared/ui/pagination/base-pagination';
import { EmptyView } from '@/shared/ui/views/empty-view';
import { QueryContent } from '@/shared/ui/views/query-content';
import { ScenarioDetailsModal } from '@/widgets/scenarios/ui/modals/scenario-details-modal';

import { LoadTestResultsToolbarView } from './load-test-results-toolbar-view';
import { LoadTestResultView } from './load-test-result-view';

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

  const loadTestResultsQuery = useLoadTestResultsQuery(
    {
      serviceId: service.id,
      scenarioId: scenario.id,
      limit,
      offset,
      ...filters
    },
    { enabled: Boolean(service.id) }
  );

  const onChangeFilters = (next: LoadTestResultsFilters) => {
    setFilters(next);
    setPage(1);
    setOffset(0);
  };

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
      <LoadTestResultsToolbarView filters={filters} setFilters={onChangeFilters} />
      <QueryContent query={loadTestResultsQuery} label="test results">
        {({ items, total }) =>
          items.length ? (
            <List sx={{ mt: 3 }}>
              {items.map((result) => (
                <LoadTestResultView
                  key={result.id}
                  result={result}
                  onSetComment={onSetComment}
                  onScenarioDetails={onScenarioDetails}
                />
              ))}
              <BasePagination page={page} total={total} limit={limit} setPage={setPage} setOffset={setOffset} />
            </List>
          ) : (
            <EmptyView
              containerSx={{ mt: 6 }}
              title="There is no results"
              description="Results from the load test pipeline will be displayed here"
            />
          )
        }
      </QueryContent>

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
