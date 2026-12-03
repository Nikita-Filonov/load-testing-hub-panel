import { useQuery } from '@tanstack/react-query';
import { servicesApi } from '@/entities/service/api/services-api';
import { FC, useMemo, useState } from 'react';
import { EmptyView } from '@/shared/ui/views/EmptyView';
import { Service } from '@/entities/service/types/Services';
import { ServiceListItem } from '@/features/service/ui/list-items/ServiceListItem';
import { SettingsView } from '@/shared/ui/views/SettingsView';
import UpdateServiceModal from '@/features/service/ui/modals/UpdateServiceModal';
import { INITIAL_SERVICES } from '@/entities/service/model/InitialState';
import { CreateServiceModal } from '@/features/service/ui/modals/CreateServiceModal';
import AddIcon from '@mui/icons-material/Add';
import { ServiceDetailsModal } from '@/widgets/services/ui/modals/ServiceDetailsModal';
import { SearchTextField } from '@/shared/ui/text-fields/SearchTextField';
import { ListView } from '@/shared/ui/views/ListView';
import { useLoadTestResultsNavigation } from '@/entities/result/lib/Hooks';

const ServicesListView: FC = () => {
  const { navigateResults } = useLoadTestResultsNavigation();
  const [service, setService] = useState<Service>(INITIAL_SERVICES.service);
  const [search, setSearch] = useState('');
  const [updateServiceModal, setUpdateServiceModal] = useState(false);
  const [createServiceModal, setCreateServiceModal] = useState(false);
  const [serviceDetailsModal, setServiceDetailsModal] = useState(false);

  const servicesQuery = useQuery(servicesApi.getServices());
  const services = servicesQuery.data?.services ?? INITIAL_SERVICES.services;

  const filteredServices = useMemo(
    () => services.filter((service) => service.name.toLowerCase().includes(search.toLowerCase())),
    [search, services]
  );

  const onViewService = (service: Service) => navigateResults(service.id);

  const onUpdateService = (service: Service) => {
    setService(service);
    setUpdateServiceModal(true);
  };

  const onServiceDetails = (service: Service) => {
    setService(service);
    setServiceDetailsModal(true);
  };

  const onCreateService = () => setCreateServiceModal(true);

  return (
    <SettingsView title={'Services'} actions={[{ icon: <AddIcon />, onClick: onCreateService }]}>
      {services.length === 0 && !servicesQuery.isFetching && (
        <EmptyView
          title={'There is no services'}
          description={'To create a service, click on the plus sign in the upper right corner'}
        />
      )}
      {services.length > 0 && !servicesQuery.isFetching && (
        <SearchTextField sx={{ mb: 2, mt: 0 }} value={search} onChange={setSearch} placeholder={'Search by name'} />
      )}
      <ListView dense loading={servicesQuery.isFetching} containerSx={{ mt: 0 }}>
        {filteredServices.map((item) => (
          <ServiceListItem
            key={item.id}
            service={item}
            onViewService={onViewService}
            onUpdateService={onUpdateService}
            onServiceDetails={onServiceDetails}
          />
        ))}
      </ListView>
      <CreateServiceModal modal={createServiceModal} setModal={setCreateServiceModal} />
      <UpdateServiceModal modal={updateServiceModal} setModal={setUpdateServiceModal} serviceId={service.id} />
      <ServiceDetailsModal modal={serviceDetailsModal} setModal={setServiceDetailsModal} serviceId={service.id} />
    </SettingsView>
  );
};

export default ServicesListView;
