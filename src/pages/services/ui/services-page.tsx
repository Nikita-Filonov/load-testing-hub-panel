import { MainLayout } from '@/shared/ui/layouts/main-layouts';
import ServicesSettingsView from '@/widgets/services/services-list-view';

const ServicesPage = () => {
  return (
    <MainLayout>
      <ServicesSettingsView />
    </MainLayout>
  );
};

export default ServicesPage;
