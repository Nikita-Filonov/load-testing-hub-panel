import { FC, useState } from 'react';

import { useCompareResultWithResultsQuery } from '@/entities/comparison';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/load-test-results/initial-state';
import { ShortLoadTestResult } from '@/entities/result/types/load-test-results';
import { BoxView } from '@/shared/ui/views/box-view';
import { EmptyView } from '@/shared/ui/views/empty-view';
import { QueryContent } from '@/shared/ui/views/query-content';
import { ScenarioDetailsModal } from '@/widgets/scenarios/ui/modals/scenario-details-modal';

import CompareResultWithResultsAverageSummaryView from './compare-result-with-results-average-summary-view';
import { CompareResultWithResultsSingleView } from './compare-result-with-results-single-view';

type CompareResultWithResultsViewProps = {
  loadTestResultId: number;
  compareWithLoadTestResults: number[];
};

const CompareResultWithResultsView: FC<CompareResultWithResultsViewProps> = (props) => {
  const { loadTestResultId, compareWithLoadTestResults } = props;

  const [result, setResult] = useState<ShortLoadTestResult>(INITIAL_LOAD_TEST_RESULTS.loadTestResultDetails);
  const [scenarioDetailsModal, setScenarioDetailsModal] = useState(false);

  const compareResultWithResultsQuery = useCompareResultWithResultsQuery(
    { loadTestResultId, compareWithLoadTestResults },
    { enabled: Boolean(compareWithLoadTestResults.length > 0) }
  );

  const onScenarioDetails = (result: ShortLoadTestResult) => {
    setResult(result);
    setScenarioDetailsModal(true);
  };

  if (compareWithLoadTestResults.length === 0 && !compareResultWithResultsQuery.isFetching) {
    return (
      <EmptyView
        containerSx={{ mt: 6, mb: 10 }}
        title={'There are no results to compare here'}
        description={'Select the results to compare, and they will be displayed here'}
      />
    );
  }

  return (
    <QueryContent query={compareResultWithResultsQuery} label="comparison">
      {({ compares, summary }) => (
        <BoxView containerSx={{ mt: 0 }}>
          {compares.length > 0 && (
            <CompareResultWithResultsAverageSummaryView
              summary={summary}
              loadTestResultId={loadTestResultId}
              compareWithLoadTestResults={compareWithLoadTestResults}
            />
          )}
          {compares.map((compare) => (
            <CompareResultWithResultsSingleView
              key={compare.compareWithLoadTestResult.id}
              compare={compare}
              loadTestResultId={loadTestResultId}
              onScenarioDetails={onScenarioDetails}
            />
          ))}

          <ScenarioDetailsModal
            modal={scenarioDetailsModal}
            setModal={setScenarioDetailsModal}
            scenarioId={result.scenario.id}
          />
        </BoxView>
      )}
    </QueryContent>
  );
};

export default CompareResultWithResultsView;
