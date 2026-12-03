import { MainLayout } from '@/shared/ui/layouts/MainLayouts';
import ResultsListView from '@/widgets/results/load-test-results/LoadTestResultsListView';

const ResultsPage = () => {
  return (
    <MainLayout>
      <ResultsListView />
    </MainLayout>
  );
};

export default ResultsPage;
