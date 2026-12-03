import { MainLayout } from '@/shared/ui/layouts/MainLayouts';
import ServicesSettingsView from '@/widgets/services/ServicesListView';

const ServicesPage = () => {
  return (
    <MainLayout>
      <ServicesSettingsView />
    </MainLayout>
  );
};

export default ServicesPage;
