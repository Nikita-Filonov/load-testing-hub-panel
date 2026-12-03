import { useQuery } from '@tanstack/react-query';
import { servicesApi } from '@/entities/service/api/services-api';
import { INITIAL_SERVICES } from '@/entities/service/model/InitialState';
import { WidgetInfoRowsView } from '@/shared/ui/views/WidgetInfoRowsView';
import { BaseInfoRowView } from '@/shared/ui/views/BaseInfoRowView';
import { FC } from 'react';
import { BoxView } from '@/shared/ui/views/BoxView';
import { ServiceNumberOfScenariosLabel } from '@/entities/service/ui/labels/ServiceNumberOfScenariosLabel';
import { ServiceNumberOfLoadTestResultsLabel } from '@/entities/service/ui/labels/ServiceNumberOfLoadTestResultsLabel';

type ServiceDetailsViewProps = {
  serviceId: number;
};

const ServiceDetailsView: FC<ServiceDetailsViewProps> = ({ serviceId }) => {
  const serviceDetailsQuery = useQuery({ ...servicesApi.getServiceDetails(serviceId), enabled: Boolean(serviceId) });
  const details = serviceDetailsQuery.data?.details ?? INITIAL_SERVICES.serviceDetails;

  return (
    <BoxView loading={serviceDetailsQuery.isFetching} containerSx={{ mt: 0 }}>
      <WidgetInfoRowsView containerSx={{ mt: 0 }}>
        <BaseInfoRowView name={'ID'} value={details.id} />
        <BaseInfoRowView name={'URL'} value={details.url} />
        <BaseInfoRowView name={'Name'} value={details.name} />
        <BaseInfoRowView name={'Cluster'} value={details.cluster} />
        <BaseInfoRowView name={'Namespace'} value={details.namespace} />
        <BaseInfoRowView name={'Number of scenarios'} component={<ServiceNumberOfScenariosLabel service={details} />} />
        <BaseInfoRowView
          name={'Number of load test results'}
          component={<ServiceNumberOfLoadTestResultsLabel service={details} />}
        />
      </WidgetInfoRowsView>
    </BoxView>
  );
};

export default ServiceDetailsView;
