import { FC, useState } from 'react';

import { useCompareResultWithResultsQuery } from '@/entities/comparison';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/LoadTestResults/InitialState';
import { ShortLoadTestResult } from '@/entities/result/types/LoadTestResults';
import { BoxView } from '@/shared/ui/views/BoxView';
import { EmptyView } from '@/shared/ui/views/EmptyView';
import { QueryContent } from '@/shared/ui/views/QueryContent';
import { ScenarioDetailsModal } from '@/widgets/scenarios/ui/modals/ScenarioDetailsModal';

import CompareResultWithResultsAverageSummaryView from './CompareResultWithResultsAverageSummaryView';
import { CompareResultWithResultsSingleView } from './CompareResultWithResultsSingleView';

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
