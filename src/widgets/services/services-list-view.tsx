import AddIcon from '@mui/icons-material/Add';
import List from '@mui/material/List';
import { FC, useState } from 'react';

import { useLoadTestResultsNavigation } from '@/entities/result/lib/hooks';
import { useServicesQuery } from '@/entities/service';
import { INITIAL_SERVICES } from '@/entities/service/model/initial-state';
import { Service } from '@/entities/service/types/services';
import { ServiceListItem } from '@/features/service/ui/list-items/service-list-item';
import { CreateServiceModal } from '@/features/service/ui/modals/create-service-modal';
import UpdateServiceModal from '@/features/service/ui/modals/update-service-modal';
import { SearchTextField } from '@/shared/ui/text-fields/search-text-field';
import { EmptyView } from '@/shared/ui/views/empty-view';
import { QueryContent } from '@/shared/ui/views/query-content';
import { SettingsView } from '@/shared/ui/views/settings-view';
import { ServiceDetailsModal } from '@/widgets/services/ui/modals/service-details-modal';

const ServicesListView: FC = () => {
  const { navigateResults } = useLoadTestResultsNavigation();
  const [service, setService] = useState<Service>(INITIAL_SERVICES.service);
  const [search, setSearch] = useState('');
  const [updateServiceModal, setUpdateServiceModal] = useState(false);
  const [createServiceModal, setCreateServiceModal] = useState(false);
  const [serviceDetailsModal, setServiceDetailsModal] = useState(false);

  const servicesQuery = useServicesQuery();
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
      <QueryContent query={servicesQuery} label="services">
        {({ services }) => (
          <>
            {services.length === 0 && (
              <EmptyView
                title={'There is no services'}
                description={'To create a service, click on the plus sign in the upper right corner'}
              />
            )}
            {services.length > 0 && (
              <SearchTextField
                sx={{ mb: 2, mt: 0 }}
                value={search}
                onChange={setSearch}
                placeholder={'Search by name'}
              />
            )}
            <List dense>
              {services
                .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
                .map((item) => (
                  <ServiceListItem
                    key={item.id}
                    service={item}
                    onViewService={onViewService}
                    onUpdateService={onUpdateService}
                    onServiceDetails={onServiceDetails}
                  />
                ))}
            </List>
          </>
        )}
      </QueryContent>
      <CreateServiceModal modal={createServiceModal} setModal={setCreateServiceModal} />
      <UpdateServiceModal modal={updateServiceModal} setModal={setUpdateServiceModal} serviceId={service.id} />
      <ServiceDetailsModal modal={serviceDetailsModal} setModal={setServiceDetailsModal} serviceId={service.id} />
    </SettingsView>
  );
};

export default ServicesListView;
