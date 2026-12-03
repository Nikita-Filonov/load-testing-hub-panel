import { BaseLabelsView } from '@/shared/ui/labels/base-labels-view';
import { ServiceNumberOfScenariosLabel } from './service-number-of-scenarios-label';
import { Service } from '@/entities/service/types/services';
import { FC } from 'react';
import { ServiceNumberOfLoadTestResultsLabel } from './service-number-of-load-test-results-label';

type Props = {
  service: Service;
};

export const ServiceListItemLabelsView: FC<Props> = ({ service }) => {
  return (
    <BaseLabelsView>
      <ServiceNumberOfScenariosLabel service={service} />
      <ServiceNumberOfLoadTestResultsLabel service={service} />
    </BaseLabelsView>
  );
};
