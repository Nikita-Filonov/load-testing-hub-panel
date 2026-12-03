import { useQuery } from '@tanstack/react-query';
import { loadTestResultsApi } from '@/entities/result/api/load-test-results-api';
import { MainLayout } from '@/shared/ui/layouts/MainLayouts';
import { useParams } from 'react-router-dom';
import LoadTestResultDetailsView from '@/widgets/results/load-test-results/LoadTestResultDetailsView';
import CompareResultWithResultsView from '@/widgets/compares/compare-result-with-results/CompareResultWithResultsView';
import { CompareResultWithResultsToolbarView } from '@/widgets/compares/compare-result-with-results/CompareResultWithResultsToolbarView';
import { CompareLoadTestResultsHistoryChartsView } from '@/widgets/compares/compare-load-test-results-history/CompareLoadTestResultsHistoryChartsView';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';

function ResultComparison({ resultId, scenarioId }: { resultId: number; scenarioId: number | null }) {
  const { data } = useQuery(loadTestResultsApi.getLoadTestResultDetails(resultId, { scenarioId }));
  const [selection, setSelection] = useState<number[] | null>(null);
  const previousId = data?.details.compare?.previousId;
  const compareWithLoadTestResults = selection ?? (previousId ? [previousId] : []);
  return (
    <MainLayout>
      <CompareResultWithResultsToolbarView
        compareWithLoadTestResults={compareWithLoadTestResults}
        setCompareWithLoadTestResults={setSelection}
      />
      <LoadTestResultDetailsView loadTestResultId={resultId} />
      <CompareResultWithResultsView
        loadTestResultId={resultId}
        compareWithLoadTestResults={compareWithLoadTestResults}
      />
      <CompareLoadTestResultsHistoryChartsView
        loadTestResultId={resultId}
        compareWithLoadTestResults={compareWithLoadTestResults}
      />
    </MainLayout>
  );
}

export default function CompareResultWithResultsPage() {
  const { serviceId, loadTestResultId } = useParams();
  const scenarioId = useSelector((state: ReduxState) => state.scenarios.scenario.id);
  if (!loadTestResultId) return null;
  return (
    <ResultComparison
      key={`${serviceId}/${loadTestResultId}/${scenarioId}`}
      resultId={Number(loadTestResultId)}
      scenarioId={scenarioId}
    />
  );
}
