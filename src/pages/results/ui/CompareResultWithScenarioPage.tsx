import { MainLayout } from '@/shared/ui/layouts/MainLayouts';
import { useParams } from 'react-router-dom';
import LoadTestResultDetailsView from '@/widgets/results/load-test-results/LoadTestResultDetailsView';
import CompareResultWithScenarioToolbarView from '@/widgets/compares/compare-result-with-scenario/CompareResultWithScenarioToolbarView';
import CompareResultWithScenarioView from '@/widgets/compares/compare-result-with-scenario/CompareResultWithScenarioView';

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
