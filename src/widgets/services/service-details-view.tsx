import { FC } from 'react';

import { useServiceDetailsQuery } from '@/entities/service';
import { INITIAL_SERVICES } from '@/entities/service/model/initial-state';
import { ServiceNumberOfLoadTestResultsLabel } from '@/entities/service/ui/labels/service-number-of-load-test-results-label';
import { ServiceNumberOfScenariosLabel } from '@/entities/service/ui/labels/service-number-of-scenarios-label';
import { BaseInfoRowView } from '@/shared/ui/views/base-info-row-view';
import { BoxView } from '@/shared/ui/views/box-view';
import { WidgetInfoRowsView } from '@/shared/ui/views/widget-info-rows-view';

type ServiceDetailsViewProps = {
  serviceId: number;
};

const ServiceDetailsView: FC<ServiceDetailsViewProps> = ({ serviceId }) => {
  const serviceDetailsQuery = useServiceDetailsQuery(serviceId, { enabled: Boolean(serviceId) });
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
