import { MainLayout } from '@/shared/ui/layouts/main-layouts';
import { useParams } from 'react-router-dom';
import LoadTestResultDetailsView from '@/widgets/results/load-test-results/load-test-result-details-view';
import MethodResultsView from '@/widgets/results/method-results/method-results-view';
import LoadTestResultsHistoryChartsView from '@/widgets/results/load-test-results-history/load-test-results-history-charts-view';
import RatioResultsView from '@/widgets/results/ratio-results/ratio-results-view';
import { LoadTestResultDetailsToolbarView } from '@/widgets/results/load-test-results/load-test-result-details-toolbar-view';
import ExceptionResultsView from '@/widgets/results/exception-results/exception-results-view';

type Params = {
  loadTestResultId: string;
};

const ResultDetailsPage = () => {
  const { loadTestResultId } = useParams<Params>();

  if (!loadTestResultId) return null;
  const resultId = Number(loadTestResultId);
  return (
    <MainLayout>
      <LoadTestResultDetailsToolbarView loadTestResultId={resultId} />
      <LoadTestResultDetailsView loadTestResultId={resultId} />
      <MethodResultsView loadTestResultId={resultId} />
      <ExceptionResultsView loadTestResultId={resultId} />
      <LoadTestResultsHistoryChartsView loadTestResultId={resultId} />
      <RatioResultsView loadTestResultId={resultId} />
    </MainLayout>
  );
};

export default ResultDetailsPage;
