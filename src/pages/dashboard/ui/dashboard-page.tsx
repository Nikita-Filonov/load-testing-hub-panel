import { MainLayout } from '@/shared/ui/layouts/main-layouts';
import DashboardResultsView from '@/widgets/dashboard/dashboard-results-view';
import { DashboardMethodsView } from '@/widgets/dashboard/methods-analytics/dashboard-methods-view';

const DashboardPage = () => {
  return (
    <MainLayout>
      <DashboardResultsView />

      <DashboardMethodsView />
    </MainLayout>
  );
};

export default DashboardPage;
