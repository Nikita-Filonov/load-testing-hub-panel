import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import { FC, useState } from 'react';

import { countNotNullValues } from '@/entities/preferences/lib/utils';
import { useLoadTestResultsQuery } from '@/entities/result';
import { getDefaultLoadTestResultsFilters } from '@/entities/result/lib/utils';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/load-test-results/initial-state';
import { LoadTestResult, LoadTestResultsFilters } from '@/entities/result/types/load-test-results';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { LoadTestResultListItem } from '@/features/result/ui/list-items/load-test-result-list-item';
import { LoadTestResultsFiltersModal } from '@/features/result/ui/modals/load-tests-results/load-test-results-filters-modal';
import { BaseModal } from '@/shared/ui/modals/base-modal';
import { BasePagination } from '@/shared/ui/pagination/base-pagination';
import { EmptyView } from '@/shared/ui/views/empty-view';
import { ListView } from '@/shared/ui/views/list-view';
import { ScenarioDetailsModal } from '@/widgets/scenarios/ui/modals/scenario-details-modal';

type SelectLoadTestResultsModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  selectedLoadTestResults: number[];
  onSelectLoadTestResults: (results: number[]) => void;
};

const limit = 20;

const SelectLoadTestResultsModal: FC<SelectLoadTestResultsModalProps> = ({
  modal,
  setModal,
  selectedLoadTestResults,
  onSelectLoadTestResults
}) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const [page, setPage] = useState(1);
  const [offset, setOffset] = useState(0);
  const [result, setResult] = useState<LoadTestResult>(INITIAL_LOAD_TEST_RESULTS.loadTestResultDetails);
  const [filters, setFilters] = useState<LoadTestResultsFilters>(getDefaultLoadTestResultsFilters());
  const [scenarioDetailsModal, setScenarioDetailsModal] = useState(false);
  const [loadTestResultsFiltersModal, setLoadTestResultsFiltersModal] = useState(false);

  const loadTestResultsQuery = useLoadTestResultsQuery(
    {
      limit,
      offset,
      serviceId: service.id,
      scenarioId: scenario.id,
      ...filters
    },
    { enabled: Boolean(modal) }
  );
  const loadTestResults = loadTestResultsQuery.data?.items ?? INITIAL_LOAD_TEST_RESULTS.loadTestResults;
  const loadTestResultsTotal = loadTestResultsQuery.data?.total ?? INITIAL_LOAD_TEST_RESULTS.loadTestResultsTotal;

  const onSelectResult = (loadTestResultId: number) => {
    onSelectLoadTestResults(
      selectedLoadTestResults.includes(loadTestResultId)
        ? selectedLoadTestResults.filter((result) => result !== loadTestResultId)
        : [...selectedLoadTestResults, loadTestResultId]
    );
  };

  const onScenarioDetails = (result: LoadTestResult) => {
    setResult(result);
    setScenarioDetailsModal(true);
  };

  const onLoadTestResultsFilters = () => setLoadTestResultsFiltersModal(true);

  return (
    <BaseModal
      modal={modal}
      setModal={setModal}
      title={'Select load test results'}
      maxWidth={'md'}
      actions={[
        {
          icon: <FilterAltOutlinedIcon />,
          onClick: onLoadTestResultsFilters,
          badgeContent: countNotNullValues(filters)
        }
      ]}
    >
      {loadTestResults.length === 0 && !loadTestResultsQuery.isFetching && (
        <EmptyView
          containerSx={{ mt: 6 }}
          title={'There is no results'}
          description={'Results from the load test pipeline will be displayed here'}
        />
      )}
      <ListView loading={loadTestResultsQuery.isFetching} containerSx={{ mt: 0 }}>
        {loadTestResults.map((result) => (
          <LoadTestResultListItem
            key={result.id}
            result={result}
            selected={selectedLoadTestResults.includes(result.id)}
            onSelectResult={onSelectResult}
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
            containerSx={{ mt: 3 }}
          />
        )}
      </ListView>

      <ScenarioDetailsModal
        modal={scenarioDetailsModal}
        setModal={setScenarioDetailsModal}
        scenarioId={result.scenario.id}
      />

      <LoadTestResultsFiltersModal
        modal={loadTestResultsFiltersModal}
        setModal={setLoadTestResultsFiltersModal}
        filters={filters}
        setFilters={setFilters}
      />
    </BaseModal>
  );
};

export default SelectLoadTestResultsModal;
