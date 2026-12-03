import { BaseLabelsView } from '@/shared/ui/labels/BaseLabelsView';
import { ServiceNumberOfScenariosLabel } from './ServiceNumberOfScenariosLabel';
import { Service } from '@/entities/service/types/Services';
import { FC } from 'react';
import { ServiceNumberOfLoadTestResultsLabel } from './ServiceNumberOfLoadTestResultsLabel';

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
