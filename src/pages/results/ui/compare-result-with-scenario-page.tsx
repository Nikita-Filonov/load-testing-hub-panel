import { MainLayout } from '@/shared/ui/layouts/main-layouts';
import { useParams } from 'react-router-dom';
import LoadTestResultDetailsView from '@/widgets/results/load-test-results/load-test-result-details-view';
import CompareResultWithScenarioToolbarView from '@/widgets/compares/compare-result-with-scenario/compare-result-with-scenario-toolbar-view';
import CompareResultWithScenarioView from '@/widgets/compares/compare-result-with-scenario/compare-result-with-scenario-view';

type Params = {
  loadTestResultId: string;
};

const CompareResultWithScenarioPage = () => {
  const { loadTestResultId } = useParams<Params>();

  if (!loadTestResultId) return null;
  const resultId = Number(loadTestResultId);
  return (
    <MainLayout>
      <CompareResultWithScenarioToolbarView />
      <LoadTestResultDetailsView loadTestResultId={resultId} />
      <CompareResultWithScenarioView loadTestResultId={resultId} />
    </MainLayout>
  );
};

export default CompareResultWithScenarioPage;
