import { MainLayout } from '@/shared/ui/layouts/main-layouts';
import ResultsListView from '@/widgets/results/load-test-results/load-test-results-list-view';

const ResultsPage = () => {
  return (
    <MainLayout>
      <ResultsListView />
    </MainLayout>
  );
};

export default ResultsPage;
