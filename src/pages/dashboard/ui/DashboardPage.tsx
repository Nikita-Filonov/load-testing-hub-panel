import { MainLayout } from '@/shared/ui/layouts/MainLayouts';
import DashboardResultsView from '@/widgets/dashboard/DashboardResultsView';
import { DashboardMethodsView } from '@/widgets/dashboard/methods-analytics/DashboardMethodsView';

const DashboardPage = () => {
  return (
    <MainLayout>
      <DashboardResultsView />

      <DashboardMethodsView />
    </MainLayout>
  );
};

export default DashboardPage;
