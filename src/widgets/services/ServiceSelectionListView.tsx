import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { useQuery } from '@tanstack/react-query';
import { servicesApi } from '@/entities/service/api/services-api';
import { INITIAL_SERVICES } from '@/entities/service/model/InitialState';
import List from '@mui/material/List';
import { useDispatch } from 'react-redux';
import { Service } from '@/entities/service/types/Services';
import { FC, useMemo, useState } from 'react';
import { BoxView } from '@/shared/ui/views/BoxView';
import { ServiceSelectionListItem } from '@/entities/service/ui/list-items/ServiceSelectionListItem';
import { useLoadTestResultsNavigation } from '@/entities/result/lib/Hooks';
import { SearchTextField } from '@/shared/ui/text-fields/SearchTextField';
import { clearServicesState } from '@/entities/service/model/Slice';

type Props = {
  onSelectServiceCallback?: () => void;
};

const ServiceSelectionListView: FC<Props> = ({ onSelectServiceCallback }) => {
  const service = useSelectedService();

  const dispatch = useDispatch();

  const { navigateResults } = useLoadTestResultsNavigation();
  const [search, setSearch] = useState('');

  const servicesQuery = useQuery(servicesApi.getServices());
  const services = servicesQuery.data?.services ?? INITIAL_SERVICES.services;

  const filteredServices = useMemo(
    () => services.filter((service) => service.name.toLowerCase().includes(search.toLowerCase())),
    [search, services]
  );

  const onSelectService = (newService: Service) => {
    if (service.id !== newService.id) {
      dispatch(clearServicesState());
      navigateResults(newService.id);
    }

    if (onSelectServiceCallback) {
      onSelectServiceCallback();
    }
  };

  return (
    <BoxView title={'Services'} loading={servicesQuery.isFetching} containerSx={{ mt: 0 }}>
      {services.length > 0 && !servicesQuery.isFetching && (
        <SearchTextField sx={{ mb: 2 }} value={search} onChange={setSearch} placeholder={'Search by name'} />
      )}
      <List dense>
        {filteredServices.map((item) => (
          <ServiceSelectionListItem
            key={item.id}
            service={item}
            selected={item.id == service.id}
            onSelectService={onSelectService}
          />
        ))}
      </List>
    </BoxView>
  );
};

export default ServiceSelectionListView;
