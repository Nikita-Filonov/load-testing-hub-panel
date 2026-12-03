import { MainLayout } from '@/shared/ui/layouts/MainLayouts';
import { useParams } from 'react-router-dom';
import LoadTestResultDetailsView from '@/widgets/results/load-test-results/LoadTestResultDetailsView';
import MethodResultsView from '@/widgets/results/method-results/MethodResultsView';
import LoadTestResultsHistoryChartsView from '@/widgets/results/load-test-results-history/LoadTestResultsHistoryChartsView';
import RatioResultsView from '@/widgets/results/ratio-results/RatioResultsView';
import { LoadTestResultDetailsToolbarView } from '@/widgets/results/load-test-results/LoadTestResultDetailsToolbarView';
import ExceptionResultsView from '@/widgets/results/exception-results/ExceptionResultsView';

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
